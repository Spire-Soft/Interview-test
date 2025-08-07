
// Represents a user in the system
export interface User {
  id: number;
  name: string;
  email: string;
  role: 'Admin' | 'Developer' | 'Tester'; // Example roles
  avatarUrl?: string; // Optional property for a user image
}
