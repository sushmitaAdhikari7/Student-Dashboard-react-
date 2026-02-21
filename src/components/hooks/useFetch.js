
import { useState } from 'react';

const useFetch = () => {
  const [loading, setLoading] = useState(false);
  const BASE_URL = 'http://127.0.0.1:8000';

  // 1. GET ALL STUDENTS
  const fetchAll = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${BASE_URL}/dashboard/`, {
        headers: { 'Accept': 'application/json' }
      });
      const data = await response.json();
      return data.students; 
    } catch (err) {
      console.error("Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  };

  // 2. ADD STUDENT
  const addStudent = async (studentData) => {
    console.log(studentData)
    const response = await fetch(`${BASE_URL}/student/add/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(studentData)
    });
    return await response.json();
  };

  // 3. DELETE STUDENT
  const deleteStudent = async (id) => {
    await fetch(`${BASE_URL}/student/delete/${id}/`, {
      method: 'DELETE', // or 'POST' depending on your Django view
    });
  };

  return { fetchAll, addStudent, deleteStudent, loading };
};

export default useFetch;


