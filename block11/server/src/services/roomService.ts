import supabase from '../lib/supabase';
import { Room } from '../types';

export async function getAllRooms(): Promise<Room[]> {
  const { data, error } = await supabase
    .from('rooms')
    .select('*')
    .order('id');

  if (error) throw new Error(error.message);
  return data || [];
}

export async function findById(id: number): Promise<Room | null> {
  const { data, error } = await supabase
    .from('rooms')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data;
}
