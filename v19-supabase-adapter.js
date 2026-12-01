// V19 Supabase data adapter. Configure with publishable/anon key ONLY.
// Pass this adapter the checkpoint array after your Supabase REST fetch succeeds.
async function loadV19Checkpoints(config){
  const {url,key,table="campus_checkpoints"}=config;
  if(!url||!key||key.includes("PASTE_"))throw new Error("Supabase URL/key haijawekwa.");
  const endpoint=url.replace(/\/$/,"")+"/rest/v1/"+encodeURIComponent(table)+"?select=*";
  const response=await fetch(endpoint,{headers:{apikey:key,Authorization:"Bearer "+key}});
  if(!response.ok)throw new Error("Supabase checkpoints HTTP "+response.status+" — kagua RLS/schema.");
  const records=await response.json();
  if(!Array.isArray(records))throw new Error("Response ya checkpoints si array.");
  return records;
}
