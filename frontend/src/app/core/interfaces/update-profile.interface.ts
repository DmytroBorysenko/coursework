export interface IUpdateProfileRequest {
  firstName: string;
  lastName: string;
  phone: string | null;
}

export interface IChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}
