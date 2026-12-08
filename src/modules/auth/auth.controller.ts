import { NextFunction, Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { AuthService } from "./auth.service";
import { sendResponse } from "../../utils/sendResponse";
import httpStatus from 'http-status';
import { IRequestUser } from "./auth.interface";



// const registerPatient = catchAsync(
//   async (req: Request, res: Response, next: NextFunction) => {
//     const result = await AuthService.registerPatient();
//     sendResponse(res, {
//       success: true,
//       statusCode: httpStatus.CREATED,
//       message: "Patient registered successfully!",
//       data: result,
//     });
//   },
// );

const registerPatient = catchAsync(async(req: Request, res: Response, next: NextFunction)=>{
    const payload = req.body;
    const { user, patient, accessToken, refreshToken } = await AuthService.registerPatient(payload);

    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: false,
        sameSite: "none", 
        maxAge : 1000 * 60 * 60 *24 // 1 day
    });
    res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: false,
        sameSite: "none", 
        maxAge : 1000 * 60 * 60 *24 * 7 // 7 day
    });


    sendResponse(res, {
      success: true,
      statusCode: httpStatus.CREATED,
      message: "Patient registered successfully!",
      data: { user, patient, accessToken, refreshToken },
    });
});

const loginUser = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const payload = req.body;
    const { accessToken, refreshToken } = await AuthService.loginUser(payload);
    res.cookie("accessToken", accessToken , {
        httpOnly: true,
        secure: false,
        sameSite: "none",
        maxAge: 1000 * 60 *60 * 24 // 1 day
    });
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "none",
      maxAge: 1000 * 60 * 60 * 24 * 7, // 7 day
    });
    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      message: "User logged in successfully!",
      data: { accessToken, refreshToken },
    });
  },
);

 const getMe = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const user = req.user as unknown as IRequestUser;
    if(!user){
        throw new Error("User information is missing in the requst!")
    }
    const result = await AuthService.getMe(user);
    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      message: "User profile retrived successfully!",
      data: result,
    });
  },
);


const refreshToken = catchAsync(async (req: Request, res : Response, next: NextFunction)=>{
    if(!req.cookies.refreshToken){
        throw new Error("Refresh token is missing!")
    };
    const { accessToken, refreshToken } = await AuthService.refreshToken(
      req.cookies.refreshToken,
    );
    sendResponse(res, {
      success: true,
      statusCode: httpStatus.CREATED,
      message: "Created accessToken by refreshToken",
      data: { accessToken, refreshToken },
    });
})



const googleLogin = catchAsync(
	async (req: Request, res: Response, next: NextFunction) => {
		const payload = req.body;
		const { accessToken, refreshToken } =
			await AuthService.googleLogin(payload);
		res.cookie("accessToken", accessToken, {
			httpOnly: true,
			secure: false,
			sameSite: "none",
			maxAge: 1000 * 60 * 60 * 24, // 1 day
		});
		res.cookie("refreshToken", refreshToken, {
			httpOnly: true,
			secure: false,
			sameSite: "none",
			maxAge: 1000 * 60 * 60 * 24 * 7, // 7 day
		});
		sendResponse(res, {
			success: true,
			statusCode: httpStatus.CREATED,
			message: "Google login successfull!",
			data: { accessToken, refreshToken },
		});
	},
);

export const AuthController = {
<<<<<<< Updated upstream
    registerPatient,
    loginUser,
    getMe,
    refreshToken
}
=======
	registerPatient,
	loginUser,
	getMe,
	refreshToken,
	googleLogin,
};
>>>>>>> Stashed changes
