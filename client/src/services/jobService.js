// jobsService.js
import { db } from '../firebase/firebase';
import { collection, doc, setDoc, getDoc, getDocs, updateDoc, query, orderBy, addDoc } from 'firebase/firestore';

// Add new job posting
export const addJob = async (jobData) => {
  try {
    const jobsRef = collection(db, "jobs");
    const jobToStore = {
      ...jobData,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    await addDoc(jobsRef, jobToStore);
    return { success: true, message: "Job added successfully" };
  } catch (error) {
    console.error("Error adding job:", error);
    throw new Error(`Failed to add job: ${error.message}`);
  }
};

// Get all jobs
export const getAllJobs = async () => {
  try {
    const jobsRef = collection(db, "jobs");
    const q = query(jobsRef, orderBy("createdAt", "desc"));
    const querySnapshot = await getDocs(q);

    const jobs = [];
    querySnapshot.forEach((doc) => {
      jobs.push({ id: doc.id, ...doc.data() });
    });

    return jobs;
  } catch (error) {
    console.error("Error fetching jobs:", error);
    throw new Error(`Failed to get jobs: ${error.message}`);
  }
};

// Update job posting
export const updateJob = async (jobId, updateData) => {
  try {
    const jobRef = doc(db, "jobs", jobId);
    await updateDoc(jobRef, {
      ...updateData,
      updatedAt: new Date()
    });
    return { success: true, message: "Job updated successfully" };
  } catch (error) {
    console.error("Error updating job:", error);
    throw new Error(`Failed to update job: ${error.message}`);
  }
};

// Get single job
export const getJob = async (jobId) => {
  try {
    const jobRef = doc(db, "jobs", jobId);
    const jobSnap = await getDoc(jobRef);
    return jobSnap.exists() ? jobSnap.data() : null;
  } catch (error) {
    console.error("Error fetching job:", error);
    throw new Error(`Failed to get job: ${error.message}`);
  }
};
