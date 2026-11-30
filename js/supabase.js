
import { createClient } from "https://esm.sh/@supabase/supabase-js";

// Endereço do projeto Supabase
const SUPABASE_URL = "https://xzgitdkyejvurgfvzfpi.supabase.co";

// Chave pública do projeto
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_jb8wuJ5-EcECrb45XoeSWw_J34mDWN1";

// Criação do cliente Supabase
export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);
