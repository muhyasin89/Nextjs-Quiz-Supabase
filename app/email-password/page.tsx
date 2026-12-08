import { Suspense } from "react";
import EmailPassword from "./EmailPassword";
import { createSupabaseServerClient } from "@/lib/supebase/server-client";

export default function EmailPasswordPage() {
    return (
        <Suspense fallback={<p>Loading...</p>}>
            <EmailPasswordAuth />
        </Suspense>
    );
}

async function EmailPasswordAuth() {
    const supabase = await createSupabaseServerClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();

    return <EmailPassword user={user} />;
}