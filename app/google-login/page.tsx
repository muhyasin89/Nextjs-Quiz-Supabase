import GoogleLogin from "./GoogleLogin";
import { createSupabaseServerClient } from "@/lib/supebase/server-client";

export default async function GoogleLoginPage() {
    const supabase = await createSupabaseServerClient()
    const {
        data: { user },
    } = await supabase.auth.getUser();


    return <GoogleLogin user={user} />;
}