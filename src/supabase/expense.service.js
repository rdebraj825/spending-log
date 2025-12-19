import supabase from "./supabase.config";

export async function create(data) {
  const { error } = await supabase.from("expenses").insert(data);
  if (error) throw error;
}

export async function update(id, data) {
  const { error } = await supabase.from("expenses").update(data).eq("id", id);
  if (error) throw error;
}

export async function remove(id) {
  const response = await supabase.from("expenses").delete().eq("id", id);
  return response;
}

export async function findAll(user_id) {
  const { data, error } = await supabase
    .from("expenses")
    .select()
    .eq("user_id", user_id);
  if (error) throw error;
  return data;
}

export async function findById(id) {
  const { data, error } = await supabase.from("expenses").select().eq("id", id);
  if (error) throw error;
  return data;
}
