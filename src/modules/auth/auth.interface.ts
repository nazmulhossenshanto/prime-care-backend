 

export interface IRegisterPatientPayload {
  name: string;
  email: string;
  password: string;
  Patient: {
    contactNumber?: string;
  };
}

export interface ILoginUser {
	email: string;
	password: string;
}

export interface IRequestUser {
	userId: string;
	name: string;
	email: string;
	
}

export interface IGoogleLoginPayload {
	idToken: string;
}
