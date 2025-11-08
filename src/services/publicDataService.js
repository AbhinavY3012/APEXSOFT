import { 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  orderBy, 
  where,
  serverTimestamp
} from 'firebase/firestore';
import { db } from '../firebase.js';

class PublicDataService {
  constructor() {
    this.collections = {
      CONTACTS: 'contacts',
      JOB_APPLICATIONS: 'jobApplications',
      INTERNSHIP_APPLICATIONS: 'internshipApplications',
      PORTFOLIO_ITEMS: 'portfolioItems',
      BLOG_POSTS: 'blogPosts',
      SERVICES: 'services',
      TESTIMONIALS: 'testimonials',
      TEAM_MEMBERS: 'teamMembers',
      JOB_OPENINGS: 'jobOpenings',
      INTERNSHIP_PROGRAMS: 'internshipPrograms',
      APP_DEVELOPMENT_REQUESTS: 'appDevelopmentRequests',
      IOS_DEVELOPMENT_REQUESTS: 'iosDevelopmentRequests',
      WEB_DEVELOPMENT_REQUESTS: 'webDevelopmentRequests'
    };
  }

  // Contact form submission
  async submitContactForm(contactData) {
    try {
      const docRef = await addDoc(collection(db, this.collections.CONTACTS), {
        ...contactData,
        submittedAt: serverTimestamp(),
        status: 'new',
        source: 'website'
      });
      return { success: true, id: docRef.id };
    } catch (error) {
      console.error('Error submitting contact form:', error);
      return { success: false, error: error.message };
    }
  }

  // Job application submission
  async submitJobApplication(applicationData) {
    try {
      const docRef = await addDoc(collection(db, this.collections.JOB_APPLICATIONS), {
        ...applicationData,
        submittedAt: serverTimestamp(),
        status: 'pending',
        source: 'website'
      });
      return { success: true, id: docRef.id };
    } catch (error) {
      console.error('Error submitting job application:', error);
      return { success: false, error: error.message };
    }
  }

  // Internship application submission
  async submitInternshipApplication(applicationData) {
    try {
      const docRef = await addDoc(collection(db, this.collections.INTERNSHIP_APPLICATIONS), {
        ...applicationData,
        submittedAt: serverTimestamp(),
        status: 'pending',
        source: 'website'
      });
      return { success: true, id: docRef.id };
    } catch (error) {
      console.error('Error submitting internship application:', error);
      return { success: false, error: error.message };
    }
  }

  // Get active job openings
  async getActiveJobOpenings() {
    try {
      const q = query(
        collection(db, this.collections.JOB_OPENINGS),
        where('isActive', '==', true),
        orderBy('createdAt', 'desc')
      );
      
      const querySnapshot = await getDocs(q);
      const jobs = [];
      
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        jobs.push({
          id: doc.id,
          ...data,
          createdAt: data.createdAt?.toDate() || new Date(),
          updatedAt: data.updatedAt?.toDate() || new Date()
        });
      });
      
      return { success: true, data: jobs };
    } catch (error) {
      console.error('Error fetching job openings:', error);
      return { success: false, error: error.message, data: [] };
    }
  }

  // Get active internship programs
  async getActiveInternshipPrograms() {
    try {
      const q = query(
        collection(db, this.collections.INTERNSHIP_PROGRAMS),
        where('status', '==', 'active'),
        orderBy('createdAt', 'desc')
      );
      
      const querySnapshot = await getDocs(q);
      const programs = [];
      
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        programs.push({
          id: doc.id,
          ...data,
          createdAt: data.createdAt?.toDate() || new Date(),
          updatedAt: data.updatedAt?.toDate() || new Date()
        });
      });
      
      return { success: true, data: programs };
    } catch (error) {
      console.error('Error fetching internship programs:', error);
      return { success: false, error: error.message, data: [] };
    }
  }

  // Android App Development Request submission
  async submitAppDevelopmentRequest(requestData) {
    try {
      const docRef = await addDoc(collection(db, this.collections.APP_DEVELOPMENT_REQUESTS), {
        ...requestData,
        submittedAt: serverTimestamp(),
        status: 'new',
        priority: 'medium',
        source: 'website'
      });
      return { success: true, id: docRef.id };
    } catch (error) {
      console.error('Error submitting app development request:', error);
      return { success: false, error: error.message };
    }
  }

  // iOS App Development Request submission
  async submitIOSDevelopmentRequest(requestData) {
    try {
      const docRef = await addDoc(collection(db, this.collections.IOS_DEVELOPMENT_REQUESTS), {
        ...requestData,
        submittedAt: serverTimestamp(),
        status: 'new',
        priority: 'medium',
        source: 'website'
      });
      return { success: true, id: docRef.id };
    } catch (error) {
      console.error('Error submitting iOS development request:', error);
      return { success: false, error: error.message };
    }
  }

  // Web Development Request submission
  async submitWebDevelopmentRequest(requestData) {
    try {
      const docRef = await addDoc(collection(db, this.collections.WEB_DEVELOPMENT_REQUESTS), {
        ...requestData,
        submittedAt: serverTimestamp(),
        status: 'new',
        priority: 'medium',
        source: 'website'
      });
      return { success: true, id: docRef.id };
    } catch (error) {
      console.error('Error submitting web development request:', error);
      return { success: false, error: error.message };
    }
  }
}

// Export singleton instance
const publicDataService = new PublicDataService();
export default publicDataService;
