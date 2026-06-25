import {create,findByEmailForLoging} from '../user/user.service.js';
import {LoginRequest} from './auth.scheme.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import 'dotenv/config';

import {CreateUserRequest} from "../user/user.schemes.js";
import {UserDetails} from "../user/user.type.js";

export const login = async (request: LoginRequest): Promise<string> => {
  const { email, password } = request
  const user = await findByEmailForLoging(email)
  const valid = await bcrypt.compare(password, user.password)
  if (!valid) {
    throw new Error('Credenciales inválidas')
  }
  const token = jwt.sign(
    { userId: user.id },
    process.env.JWT_SECRET!,
    { expiresIn: '10m' }
  )
  return token
}

export const registerUser = async(request:CreateUserRequest) : Promise<UserDetails> => {
  return await create(request);
}
