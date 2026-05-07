import bcrypt from 'bcryptjs';
import supabase from '../lib/supabase';
import { User } from '../types';

export async function registerUser(data: {
  username: string;
  password: string;
  full_name: string;
  email: string;
  block_number: string;
}): Promise<Omit<User, 'password'>> {
  // Check username uniqueness
  const { data: existingUser } = await supabase
    .from('users')
    .select('id')
    .eq('username', data.username)
    .maybeSingle();

  if (existingUser) {
    throw new Error('Username already exists');
  }

  // Check email uniqueness
  const { data: existingEmail } = await supabase
    .from('users')
    .select('id')
    .eq('email', data.email)
    .maybeSingle();

  if (existingEmail) {
    throw new Error('Email already exists');
  }

  const hashedPassword = await bcrypt.hash(data.password, 10);

  const { data: user, error } = await supabase
    .from('users')
    .insert({
      username: data.username,
      password: hashedPassword,
      full_name: data.full_name,
      email: data.email,
      block_number: data.block_number,
      email_verified: false,
    })
    .select('id, username, full_name, email, block_number, email_verified')
    .single();

  if (error) throw new Error(error.message);
  return user;
}

export async function authenticate(username: string, password: string): Promise<User> {
  const { data: user, error } = await supabase
    .from('users')
    .select('*')
    .eq('username', username)
    .maybeSingle();

  if (error) throw new Error(error.message);
  if (!user) throw new Error('Invalid username or password');

  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) throw new Error('Invalid username or password');

  if (!user.email_verified) {
    throw new Error('Email not verified. Please check your inbox for the OTP.');
  }

  return user;
}

export async function findById(id: number): Promise<User | null> {
  const { data, error } = await supabase
    .from('users')
    .select('id, username, full_name, email, block_number, email_verified')
    .eq('id', id)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data;
}

export async function findByEmail(email: string): Promise<User | null> {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('email', email)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data;
}

export async function setEmailVerified(email: string): Promise<void> {
  const { error } = await supabase
    .from('users')
    .update({ email_verified: true })
    .eq('email', email);

  if (error) throw new Error(error.message);
}
