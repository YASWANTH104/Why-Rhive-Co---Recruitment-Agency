import {auth} from "./firebase"
import {createUserWithEmailAndPassword,signInWithEmailAndPassword,signOut,GoogleAuthProvider,signInWithPopup,sendPasswordResetEmail,sendEmailVerification,updatePassword} from "firebase/auth"    

export const doCreateUserWithEmailAndPassword=async(email,password)=>{
    return createUserWithEmailAndPassword(auth,email,password);
}

export const doSignInWithEmailAndPassword=async(email,password)=>{
    return signInWithEmailAndPassword(auth,email,password);
}

export const doSignInWithGoogle=async()=>{
    const provider=new GoogleAuthProvider();
    const result=await signInWithPopup(auth,provider);
    //result.user
    return result;
}

export const doSignOut=async()=>{
    return signOut(auth);
}


// export const doPasswordChange=(password)=>{
//     return updatePassword(auth.currentUser,password);
// }

// export const doPasswordReset=async(email)=>{
//     return sendPasswordResetEmail(auth,email);
// }

// export const doSendEmailVerification=()=>{
//     return sendEmailVerification(auth.currentUser,{
//         url:`${window.location.origin}/home`,
//     });
// }