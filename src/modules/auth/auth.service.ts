import bcrypt from "bcryptjs";
import { prisma } from "../../lib/prisma";
import { ILoginUser, IRegisterPatientPayload, IRequestUser } from "./auth.interface";
import config from "../../config"; 
import { jwtUtils } from "../../utils/jwt";
import { JwtPayload, SignOptions } from "jsonwebtoken";
 


const registerPatient = async(payload: IRegisterPatientPayload)=>{

    const {name, password} = payload;
    const email = payload.email.trim().toLowerCase();
    const isUserExists = await prisma.user.findUnique({
        where: {
            email
        }
    }); 

    if(isUserExists){
        throw new Error("User with this email already exists. Please login...")
    };

    const hashedPassword = await bcrypt.hash(password, config.bcrypt_salt_rounds);
    const createdUser = await prisma.user.create({
        data: {
            name,
            email,
            password: hashedPassword,
            patient: {
                create: {
                    name, email
                }
            }
        },
        omit: {
            password: true
        },
        include: {
            patient: true
        }
    });

    const {patient, ...user } = createdUser;

    const jwtPayload = {
        userId : user.id,
        name: user.name,
        email: user.email,
        role:user.role
    };

    const accessToken = jwtUtils.createToken(jwtPayload, config.jwt_access_secret, config.jwt_access_expires_in as SignOptions);
    const refreshToken = jwtUtils.createToken(jwtPayload, config.jwt_refresh_secret, config.jwt_refresh_expires_in as SignOptions);

    return {user, patient, accessToken, refreshToken}



};

const loginUser  = async(payload: ILoginUser)=>{
    const {password} = payload;
    const email = payload.email.trim().toLowerCase();
    const user = await prisma.user.findUnique({
        where: {
            email: email
        }
    });

    if(!user){
        throw new Error("Error not found!")
    };
    if(user.status === "BLOCKED"){
        throw new Error("User is blocked. Please contact to the support.")
    };

            if(user.isDeleted || user.status === "DELETED"){
                throw new Error("User is deleted.")
            }
            const isPasswordMatched = await bcrypt.compare(password, user.password);
            if(!isPasswordMatched){
                throw new Error("Invalid credentials!")
            }
            const jwtPayload = {
                userId : user.id,
                name: user.name,
                email: user.email,
                role : user.role
            };

            const accessToken = jwtUtils.createToken(jwtPayload, config.jwt_access_secret, config.jwt_access_expires_in as SignOptions);
            const refreshToken = jwtUtils.createToken(jwtPayload, config.jwt_refresh_secret, config.jwt_refresh_expires_in as SignOptions);

            return {accessToken, refreshToken}

};

const getMe = async (user : IRequestUser)=>{
    const {userId} = user;
    const isUserExists = await prisma.user.findUnique({
        where: {
            id: userId
        },
        include: {
            patient: true
        },
        omit: {
            password: true
        }
    });

    if(!isUserExists){
        throw new Error("User not found!")
    };
    if(isUserExists.status === "BLOCKED"){
        throw new Error("User is blocked. Please contact to the support.")
    }
    if(isUserExists.isDeleted || isUserExists.status === "DELETED"){
        throw new Error("User is deleted.")
    };

    return isUserExists;
}

const refreshToken = async (token : string)=>{
const verifiedRefreshToken = jwtUtils.verifyToken(token,config.jwt_refresh_secret);
if(!verifiedRefreshToken.success || !verifiedRefreshToken.data){
    throw new Error(config.node_env === "development" ? verifiedRefreshToken.error : "Invalid refresh token")
}
const data = verifiedRefreshToken.data as JwtPayload;
const user = await prisma.user.findUnique({
    where: {id: data.userId}
});
if(!user || user.isDeleted || user.status !== "ACTIVE"){
    throw new Error("User is inactive or not found")
};

const jwtPayload = {
    userId : user.id,
    name : user.name,
    email : user.email,
    role : user.role
};

const accessToken = jwtUtils.createToken(jwtPayload, config.jwt_access_secret, config.jwt_access_expires_in as SignOptions);

const refreshToken = jwtUtils.createToken(jwtPayload, config.jwt_refresh_secret, config.jwt_refresh_expires_in as SignOptions);

return {accessToken, refreshToken}


}


export const AuthService = {
    registerPatient,
    loginUser,
    getMe, 
    refreshToken
}