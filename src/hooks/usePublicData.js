import { useState, useEffect, useCallback } from 'react';
import publicDataService from '../services/publicDataService';

// Generic hook for fetching public data
export const usePublicData = (fetchFunction) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await fetchFunction();
      
      if (result.success) {
        setData(result.data);
      } else {
        setError(result.error);
        setData([]);
      }
    } catch (err) {
      setError(err.message);
      setData([]);
    }
    
    setLoading(false);
  }, [fetchFunction]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const refetch = useCallback(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch };
};

// Hook for job openings
export const useJobOpenings = () => {
  return usePublicData(publicDataService.getActiveJobOpenings.bind(publicDataService));
};

// Hook for internship programs
export const useInternshipPrograms = () => {
  return usePublicData(publicDataService.getActiveInternshipPrograms.bind(publicDataService));
};

// Hook for form submissions
export const useFormSubmission = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const submitContactForm = useCallback(async (formData) => {
    setLoading(true);
    setError(null);
    setSuccess(false);
    
    try {
      const result = await publicDataService.submitContactForm(formData);
      
      if (result.success) {
        setSuccess(true);
      } else {
        setError(result.error);
      }
      
      setLoading(false);
      return result;
    } catch (err) {
      setError(err.message);
      setLoading(false);
      return { success: false, error: err.message };
    }
  }, []);

  const submitJobApplication = useCallback(async (formData) => {
    setLoading(true);
    setError(null);
    setSuccess(false);
    
    try {
      const result = await publicDataService.submitJobApplication(formData);
      
      if (result.success) {
        setSuccess(true);
      } else {
        setError(result.error);
      }
      
      setLoading(false);
      return result;
    } catch (err) {
      setError(err.message);
      setLoading(false);
      return { success: false, error: err.message };
    }
  }, []);

  const submitInternshipApplication = useCallback(async (formData) => {
    setLoading(true);
    setError(null);
    setSuccess(false);
    
    try {
      const result = await publicDataService.submitInternshipApplication(formData);
      
      if (result.success) {
        setSuccess(true);
      } else {
        setError(result.error);
      }
      
      setLoading(false);
      return result;
    } catch (err) {
      setError(err.message);
      setLoading(false);
      return { success: false, error: err.message };
    }
  }, []);

  const submitAppDevelopmentRequest = useCallback(async (formData) => {
    setLoading(true);
    setError(null);
    setSuccess(false);
    
    try {
      const result = await publicDataService.submitAppDevelopmentRequest(formData);
      
      if (result.success) {
        setSuccess(true);
      } else {
        setError(result.error);
      }
      
      setLoading(false);
      return result;
    } catch (err) {
      setError(err.message);
      setLoading(false);
      return { success: false, error: err.message };
    }
  }, []);

  const submitIOSDevelopmentRequest = useCallback(async (formData) => {
    setLoading(true);
    setError(null);
    setSuccess(false);
    
    try {
      const result = await publicDataService.submitIOSDevelopmentRequest(formData);
      
      if (result.success) {
        setSuccess(true);
      } else {
        setError(result.error);
      }
      
      setLoading(false);
      return result;
    } catch (err) {
      setError(err.message);
      setLoading(false);
      return { success: false, error: err.message };
    }
  }, []);

  const submitWebDevelopmentRequest = useCallback(async (formData) => {
    setLoading(true);
    setError(null);
    setSuccess(false);
    
    try {
      const result = await publicDataService.submitWebDevelopmentRequest(formData);
      
      if (result.success) {
        setSuccess(true);
      } else {
        setError(result.error);
      }
      
      setLoading(false);
      return result;
    } catch (err) {
      setError(err.message);
      setLoading(false);
      return { success: false, error: err.message };
    }
  }, []);

  const resetForm = useCallback(() => {
    setError(null);
    setSuccess(false);
    setLoading(false);
  }, []);

  return {
    loading,
    error,
    success,
    submitContactForm,
    submitJobApplication,
    submitInternshipApplication,
    submitAppDevelopmentRequest,
    submitIOSDevelopmentRequest,
    submitWebDevelopmentRequest,
    resetForm
  };
};
