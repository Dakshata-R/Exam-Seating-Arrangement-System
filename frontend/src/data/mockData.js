export const mockVenues = [
  {
    id: 1,
    name: 'Main Hall A',
    capacity: 50,
    date: '2024-03-15',
    startTime: '09:00',
    endTime: '12:00',
    course: 'Computer Science',
    status: 'available'
  },
  {
    id: 2,
    name: 'Block B Hall',
    capacity: 30,
    date: '2024-03-16',
    startTime: '14:00',
    endTime: '17:00',
    course: 'Mathematics',
    status: 'available'
  },
  {
    id: 3,
    name: 'Science Auditorium',
    capacity: 100,
    date: '2024-03-17',
    startTime: '10:00',
    endTime: '13:00',
    course: 'Physics',
    status: 'unavailable'
  },
  {
    id: 4,
    name: 'Engineering Hall',
    capacity: 60,
    date: '2024-03-18',
    startTime: '09:00',
    endTime: '12:00',
    course: 'Electrical Engineering',
    status: 'available'
  },
  {
    id: 5,
    name: 'Library Hall',
    capacity: 40,
    date: '2024-03-19',
    startTime: '14:00',
    endTime: '17:00',
    course: 'Chemistry',
    status: 'available'
  },
  {
    id: 6,
    name: 'Library ',
    capacity: 40,
    date: '2024-03-19',
    startTime: '14:00',
    endTime: '17:00',
    course: 'Chemistry',
    status: 'available'
  },
  {
    id: 7,
    name: 'Library 1',
    capacity: 40,
    date: '2026-03-05',
    startTime: '14:00',
    endTime: '17:00',
    course: 'Chemistry',
    status: 'available'
  }
];

export const mockSeatings = [
  {
    id: 1,
    student: {
      name: 'John Doe',
      regno: 'CS2023001'
    },
    venue: {
      name: 'Main Hall A',
      hallNumber: 'A101',
      seat: 'A12'
    },
    course: 'Computer Science',
    date: '2024-03-15',
    time: '09:00-12:00'
  },
  {
    id: 2,
    student: {
      name: 'Jane Smith',
      regno: 'CS2023002'
    },
    venue: {
      name: 'Block B Hall',
      hallNumber: 'B205',
      seat: 'B08'
    },
    course: 'Mathematics',
    date: '2024-03-16',
    time: '14:00-17:00'
  }
];