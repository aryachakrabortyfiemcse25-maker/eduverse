// Auth functionality has been migrated to Supabase
// This file is kept for backward compatibility but is no longer used

export const authClient = {}

export const signIn = {} as any
export const signUp = {} as any
export const signOut = () => {}
export const useSession = () => ({ data: null, isPending: false })

export const signInWithGoogle = () => {}
export const signInWithGithub = () => {}

