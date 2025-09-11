import { db } from './firebase';
import { doc, setDoc, getDoc, getDocs, collection, query, orderBy, updateDoc } from 'firebase/firestore';

// Store user registration data in Firestore
export const storeUserRegistration = async (userData) => {
  try {
    const { uid, fullName, email, phoneNumber, location, resume, linkedin, github, portfolio } = userData;
    
    const userRef = doc(db, "users", uid);
    const userDataToStore = {
      fullName,
      email,
      phoneNumber,
      location,
      resume,
      linkedin,
      github,
      portfolio,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    await setDoc(userRef, userDataToStore);
    return { success: true, message: "User data stored successfully" };
  } catch (error) {
    console.error("Error storing user data in Firestore:", error);
    throw new Error(`Failed to store user data: ${error.message}`);
  }
};

// Get user data from Firestore
export const getUserData = async (uid) => {
  try {
    const userRef = doc(db, "users", uid);
    const userSnap = await getDoc(userRef);
    
    if (userSnap.exists()) {
      return userSnap.data();
    } else {
      return null;
    }
  } catch (error) {
    console.error("Error getting user data:", error);
    throw new Error(`Failed to get user data: ${error.message}`);
  }
};

// Update user data in Firestore
export const updateUserData = async (uid, updateData) => {
  try {
    const userRef = doc(db, "users", uid);
    await updateDoc(userRef, {
      ...updateData,
      updatedAt: new Date()
    });
    return { success: true, message: "User data updated successfully" };
  } catch (error) {
    console.error("Error updating user data:", error);
    throw new Error(`Failed to update user data: ${error.message}`);
  }
};

// Get all users from Firestore (for admin panel)
export const getAllUsers = async () => {
  try {
    const usersRef = collection(db, "users");
    const q = query(usersRef, orderBy("createdAt", "desc"));
    const querySnapshot = await getDocs(q);
    
    const users = [];
    querySnapshot.forEach((doc) => {
      users.push({
        id: doc.id,
        ...doc.data()
      });
    });
    
    return users;
  } catch (error) {
    console.error("Error getting all users:", error);
    throw new Error(`Failed to get users: ${error.message}`);
  }
};
