import bcrypt from "bcryptjs";
import { prisma } from "../../lib/prisma";
import { IRegisterPatientPayload } from "./auth.interface";
import config from "../../config"; 
import { jwtUtils } from "../../utils/jwt";
import { SignOptions } from "jsonwebtoken";
 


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



}



export const AuthService = {
    registerPatient
}