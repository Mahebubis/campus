// API Service - Handles all backend communication
const API_BASE_URL = 'https://campus.internshipstudio.com/api';

class APIService {
  constructor() {
    this.token = localStorage.getItem('tpo_token');
  }



  // Get auth headers
  getHeaders() {
    const token = localStorage.getItem('tpo_token');

    const headers = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    return headers;
  }


  // Drive Events APIs
  async getDriveEvents(month = null, year = null, status = null) {
    const params = new URLSearchParams();
    if (month) params.append("month", month);
    if (year) params.append("year", year);
    if (status) params.append("status", status);

    const queryString = params.toString();
    // ✅ CORRECT
    const url = `${API_BASE_URL}/drives/drive_events.php${queryString ? "?" + queryString : ""}`;

    const response = await fetch(url, {
      method: "GET",
      headers: this.getHeaders(),
    });

    return this.handleResponse(response);
  }

  async createDriveEvent(eventData) {
    const response = await fetch(`${API_BASE_URL}/drives/drive_events.php`, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify(eventData),
    });

    return this.handleResponse(response);
  }

  async updateDriveEvent(eventId, eventData) {
    const response = await fetch(`${API_BASE_URL}/drives/drive_events.php`, {
      method: "PUT",
      headers: this.getHeaders(),
      body: JSON.stringify({ ...eventData, id: eventId }),
    });

    return this.handleResponse(response);
  }

  async deleteDriveEvent(eventId) {
    const response = await fetch(`${API_BASE_URL}/drives/drive_events.php?id=${eventId}`, {
      method: "DELETE",
      headers: this.getHeaders(),
    });

    return this.handleResponse(response);
  }


  // Get company applicants
  async getCompanyApplicants(companyId) {
    const response = await fetch(`${API_BASE_URL}/companies/companies.php/${companyId}/applicants`, {
      method: 'GET',
      headers: this.getHeaders(),
    });

    return this.handleResponse(response);
  }

  // Update applicant status
  async updateApplicantStatus(applicantId, statusData) {
    const response = await fetch(`${API_BASE_URL}/applications/applications.php/${applicantId}`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(statusData),
    });

    return this.handleResponse(response);
  }


  // Handle API response
  async handleResponse(response) {
    const data = await response.json();
    console.log('response: ', data)

    if (!response.ok) {
      throw new Error(data.message || 'API request failed');
    }

    return data;
  }

  // Set token
  setToken(token) {
    this.token = token;
    if (token) {
      localStorage.setItem('tpo_token', token);

    } else {
      localStorage.removeItem('tpo_token');
    }
  }

  // Authentication APIs
  async login(credential) {
    const response = await fetch(`${API_BASE_URL}/auth/login.php`, {
      method: 'POST',

      headers: this.getHeaders(),
      body: JSON.stringify(credential),
    });

    const data = await this.handleResponse(response);
    if (data.success && data.data.token) {
      this.setToken(data.data.token);
    }
    return data;
  }

  async register(userData) {
    const response = await fetch(`${API_BASE_URL}/auth/register.php`, {
      method: 'POST',

      headers: this.getHeaders(),
      body: JSON.stringify(userData),
    });

    const data = await this.handleResponse(response);
    if (data.success && data.data.token) {
      this.setToken(data.data.token);
    }
    return data;
  }

  async logout() {
    try {
      await fetch(`${API_BASE_URL}/auth/logout.php`, {
        method: 'POST',
        headers: this.getHeaders(),
      });
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      this.setToken(null);
    }
  }

  async validateSession() {
    const response = await fetch(`${API_BASE_URL}/auth/validate.php`, {
      method: 'GET',

      headers: this.getHeaders(),
    });

    return this.handleResponse(response);
  }

  // Dashboard APIs
  async getDashboard() {
    const response = await fetch(`${API_BASE_URL}/dashboard/dashboard.php`, {
      method: 'GET',

      headers: this.getHeaders(),
    });

    return this.handleResponse(response);
  }

  // Students APIs
  async getStudents(params = {}) {
    const queryParams = new URLSearchParams(params).toString();
    const url = `${API_BASE_URL}/students/students.php${queryParams ? '?' + queryParams : ''}`;

    const response = await fetch(url, {
      method: 'GET',

      headers: this.getHeaders(),
    });

    return this.handleResponse(response);
  }

  async getStudent(id) {
    const response = await fetch(`${API_BASE_URL}/students/students.php/${id}`, {
      method: 'GET',

      headers: this.getHeaders(),
    });

    return this.handleResponse(response);
  }

  async createStudent(studentData) {
    const response = await fetch(`${API_BASE_URL}/students/students.php`, {
      method: 'POST',

      headers: this.getHeaders(),
      body: JSON.stringify(studentData),
    });

    return this.handleResponse(response);
  }

  async updateStudent(id, studentData) {
    const response = await fetch(`${API_BASE_URL}/students/students.php/${id}`, {
      method: 'PUT',

      headers: this.getHeaders(),
      body: JSON.stringify(studentData),
    });

    return this.handleResponse(response);
  }

  async deleteStudent(id) {
    const response = await fetch(`${API_BASE_URL}/students/students.php/${id}`, {
      method: 'DELETE',

      headers: this.getHeaders(),
    });

    return this.handleResponse(response);
  }

  exportStudents(params = {}) {
    const queryParams = new URLSearchParams(params).toString();
    const url = `${API_BASE_URL}/students/students.php/export${queryParams ? '?' + queryParams : ''}`;
    window.open(url, '_blank');
  }

  // Analytics APIs
  async getAnalytics() {
    const response = await fetch(`${API_BASE_URL}/analytics/analytics.php`, {
      method: 'GET',

      headers: this.getHeaders(),
    });

    return this.handleResponse(response);
  }

  // Companies APIs
  // async getCompanies(filter = 'all') {
  //   const response = await fetch(`${API_BASE_URL}/companies/companies.php?filter=${filter}`, {
  //     method: 'GET',

  //     headers: this.getHeaders(),
  //   });

  //   return this.handleResponse(response);
  // }

  // async createCompany(companyData) {
  //   const response = await fetch(`${API_BASE_URL}/companies/companies.php`, {
  //     method: 'POST',

  //     headers: this.getHeaders(),
  //     body: JSON.stringify(companyData),
  //   });

  //   return this.handleResponse(response);
  // }

  // Companies APIs
  async getCompanies(filter = 'all') {
    const response = await fetch(`${API_BASE_URL}/companies/companies.php?filter=${filter}`, {
      method: 'GET',
      headers: this.getHeaders(),
    });

    return this.handleResponse(response);
  }

  async getCompany(id) {
    const response = await fetch(`${API_BASE_URL}/companies/companies.php/${id}`, {
      method: 'GET',
      headers: this.getHeaders(),
    });

    return this.handleResponse(response);
  }

  async createCompany(companyData) {
    const response = await fetch(`${API_BASE_URL}/companies/companies.php`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(companyData),
    });

    return this.handleResponse(response);
  }

  async updateCompany(id, companyData) {
    const response = await fetch(`${API_BASE_URL}/companies/companies.php/${id}`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(companyData),
    });

    return this.handleResponse(response);
  }

  async deleteCompany(id) {
    const response = await fetch(`${API_BASE_URL}/companies/companies.php/${id}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });

    return this.handleResponse(response);
  }

  // Drives APIs
  async getDrives() {
    const response = await fetch(`${API_BASE_URL}/drives/drives.php`, {
      method: 'GET',

      headers: this.getHeaders(),
    });

    return this.handleResponse(response);
  }

  async createDrive(driveData) {
    const response = await fetch(`${API_BASE_URL}/drives/drives.php`, {
      method: 'POST',

      headers: this.getHeaders(),
      body: JSON.stringify(driveData),
    });

    return this.handleResponse(response);
  }

  // Settings APIs
  // async getSettings() {
  //   const response = await fetch(`${API_BASE_URL}/settings/settings.php`, {
  //     method: 'GET',

  //     headers: this.getHeaders(),
  //   });

  //   return this.handleResponse(response);
  // }


  // async updateSettings(settings) {
  //   const response = await fetch(`${API_BASE_URL}/settings/settings.php`, {
  //     method: 'POST',

  //     headers: this.getHeaders(),
  //     body: JSON.stringify(settings),
  //   });

  //   return this.handleResponse(response);
  // }

  // Settings APIs
  async getSettings() {
    const response = await fetch(`${API_BASE_URL}/settings/settings.php`, {
      method: "GET",
      headers: this.getHeaders(),
    });
    return this.handleResponse(response);
  }

  async updateSettings(settings) {
    const response = await fetch(`${API_BASE_URL}/settings/settings.php`, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify(settings),
    });
    return this.handleResponse(response);
  }

  // Upload Logo
  async uploadLogo(file, directory = "logos") {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("directory", directory);

    try {
      const response = await fetch(`${API_BASE_URL}/upload/logo.php`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("tpo_token")}`,
        },
        body: formData,
      });

      return await response.json();
    } catch (error) {
      console.error("Upload error:", error);
      return { success: false, message: error.message };
    }
  }

}

// Create singleton instance
const apiService = new APIService();

export default apiService;