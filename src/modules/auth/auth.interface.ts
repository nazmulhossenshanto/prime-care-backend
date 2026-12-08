import type { Role } from "../../generated/prisma/enums";

export interface IRegisterPatientPayload {
	name: string;
	email: string;
	password: string;
}

export interface ILoginUser {
	email: string;
	password: string;
}

export interface IRequestUser {
	userId: string;
	name: string;
	email: string;
	role: Role;
}

export interface IGoogleLoginPayload {
	idToken: string;
}
