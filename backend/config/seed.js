import Task from '../models/Task.js';

export const seedDatabase = async () => {
  try {
    const count = await Task.countDocuments();
    if (count > 0) {
      console.log('🌱 Database already has data. Skipping seeding.');
      return;
    }

    console.log('🌱 Database is empty. Seeding sample tasks...');

    const today = new Date();
    
    const overdueDate = new Date();
    overdueDate.setDate(today.getDate() - 3); // 3 days ago

    const futureDate1 = new Date();
    futureDate1.setDate(today.getDate() + 2); // 2 days from now

    const futureDate2 = new Date();
    futureDate2.setDate(today.getDate() + 5); // 5 days from now

    const sampleTasks = [
      {
        title: '🚀 Deploy task tracker to production',
        description: 'Complete final tests, setup environment variables, configure the reverse proxy, and launch the application on the cloud server.',
        status: 'Completed',
        priority: 'High',
        dueDate: overdueDate,
        category: 'Deployment',
        subtasks: [
          { title: 'Set up PM2 process manager', isCompleted: true },
          { title: 'Configure Nginx block', isCompleted: true },
          { title: 'Test production build locally', isCompleted: true }
        ],
        activityLog: [
          { action: 'Task created', timestamp: overdueDate },
          { action: "Status changed from 'Todo' to 'In Progress'", timestamp: overdueDate },
          { action: "Status changed from 'In Progress' to 'Completed'", timestamp: today }
        ]
      },
      {
        title: '💻 Implement Kanban drag-and-drop',
        description: 'Implement native HTML5 drag-and-drop event handlers in React. Link it with the PUT /api/tasks/:id endpoint to save status transitions dynamically.',
        status: 'In Progress',
        priority: 'High',
        dueDate: futureDate1,
        category: 'Frontend',
        subtasks: [
          { title: 'Bind dragStart and dragOver events', isCompleted: true },
          { title: 'Handle drop events and update backend state', isCompleted: false },
          { title: 'Add hover/ghost card styling effects', isCompleted: false }
        ],
        activityLog: [
          { action: 'Task created', timestamp: new Date(today.getTime() - 3600000) },
          { action: "Status changed from 'Todo' to 'In Progress'", timestamp: today }
        ]
      },
      {
        title: '🎨 Design logo and brand identity',
        description: 'Design vectors for the new brand. Pick a harmonized HSL color palette (indigo/violet primary) and select elegant Outfit + Jakarta fonts.',
        status: 'Todo',
        priority: 'Medium',
        dueDate: futureDate2,
        category: 'Design',
        subtasks: [
          { title: 'Brainstorm logo concepts', isCompleted: false },
          { title: 'Export SVGs in dark/light variations', isCompleted: false }
        ],
        activityLog: [
          { action: 'Task created', timestamp: today }
        ]
      },
      {
        title: '🐛 Fix mobile navbar alignment issue',
        description: 'The navbar columns overflow horizontally on screen widths under 400px. Adjust flex wrap and clean up paddings.',
        status: 'Todo',
        priority: 'Medium',
        dueDate: overdueDate, // Overdue task!
        category: 'Bug',
        subtasks: [],
        activityLog: [
          { action: 'Task created', timestamp: overdueDate }
        ]
      },
      {
        title: '📝 Write API endpoint documentation',
        description: 'Document standard MERN REST routes, payload specifications, query parameters (status/priority filters), and sample responses.',
        status: 'Todo',
        priority: 'Low',
        dueDate: futureDate1,
        category: 'Docs',
        subtasks: [
          { title: 'Draft endpoints Markdown file', isCompleted: false }
        ],
        activityLog: [
          { action: 'Task created', timestamp: today }
        ]
      }
    ];

    await Task.insertMany(sampleTasks);
    console.log('🎉 Database successfully seeded with 5 sample tasks.');
  } catch (error) {
    console.error(`❌ Error seeding database: ${error.message}`);
  }
};
