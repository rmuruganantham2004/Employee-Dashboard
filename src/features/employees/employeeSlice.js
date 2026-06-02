import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const indianNames = [
  "Aarav Sharma", "Priya Patel", "Arjun Kumar", "Neha Gupta", 
  "Rahul Singh", "Anjali Desai", "Vikram Reddy", "Sneha Iyer", 
  "Karthik Nair", "Pooja Menon"
];

// Async thunk to fetch initial employees from API
export const fetchEmployees = createAsyncThunk(
  'employees/fetchEmployees',
  async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!response.ok) {
      throw new Error('Failed to fetch employees');
    }
    const data = await response.json();
    
    // Map to Indian names
    const mappedData = data.map((emp, index) => ({
      ...emp,
      name: indianNames[index % indianNames.length]
    }));
    return mappedData;
  }
);

const initialState = {
  employees: [],
  loading: false,
  error: null,
};

export const employeeSlice = createSlice({
  name: 'employees',
  initialState,
  reducers: {
    // Add a new employee to the list
    addEmployee: (state, action) => {
      state.employees.unshift(action.payload);
    },
    // Edit an existing employee
    editEmployee: (state, action) => {
      const index = state.employees.findIndex(emp => emp.id === action.payload.id);
      if (index !== -1) {
        state.employees[index] = action.payload;
      }
    },
    // Delete an employee by ID
    deleteEmployee: (state, action) => {
      state.employees = state.employees.filter(emp => emp.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      // Handle pending state while fetching
      .addCase(fetchEmployees.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      // Handle fulfilled state when data is successfully fetched
      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.loading = false;
        // Check if employees already exist to avoid overwriting on re-navigation
        if (state.employees.length === 0) {
           state.employees = action.payload;
        }
      })
      // Handle rejected state when an error occurs
      .addCase(fetchEmployees.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch employees';
      });
  },
});

export const { addEmployee, editEmployee, deleteEmployee } = employeeSlice.actions;

export default employeeSlice.reducer;
