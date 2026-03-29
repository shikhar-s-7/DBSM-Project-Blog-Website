// PATH: lib/mockData.ts  →  Mock data (replace with real API calls later)

import { User, Blog, Comment } from "./types";

export const mockUsers: User[] = [
  { user_id: 1, username: "johndoe", email: "john@example.com", is_admin: false },
  { user_id: 2, username: "janedoe", email: "jane@example.com", is_admin: false },
  { user_id: 3, username: "mikebrown", email: "mike@example.com", is_admin: true },
];

export const mockBlogs: Blog[] = [
  {
    blog_id: 1,
    title: "Getting Started with React",
    content: `React is a powerful JavaScript library for building user interfaces. In this comprehensive guide, we'll explore the fundamentals of React and how to get started with your first project.\n\nReact makes it painless to create interactive UIs. Design simple views for each state in your application, and React will efficiently update and render just the right components when your data changes.\n\nOne of the core concepts in React is the component model. Components let you split the UI into independent, reusable pieces, and think about each piece in isolation. A component can be as small as a button or as large as an entire page.\n\nState management is another crucial aspect. React's useState and useEffect hooks give you powerful tools to handle dynamic data and side effects without writing class components.`,
    created_at: "2026-03-25",
    author: mockUsers[0],
  },
  {
    blog_id: 2,
    title: "The Future of Web Development",
    content: `Web development is evolving at a rapid pace. New technologies, frameworks, and best practices emerge constantly, reshaping how we build digital experiences.\n\nServer components, edge computing, and AI-assisted coding are just a few of the trends redefining the landscape. Frameworks like Next.js are leading the charge with hybrid rendering strategies that balance performance and interactivity.\n\nThe shift toward full-stack JavaScript has blurred the line between frontend and backend, enabling developers to build end-to-end applications with a single language and cohesive toolchain.\n\nLooking ahead, WebAssembly and progressive web apps will continue to close the gap between native and web experiences.`,
    created_at: "2026-03-24",
    author: mockUsers[1],
  },
  {
    blog_id: 3,
    title: "Understanding TypeScript",
    content: `TypeScript is JavaScript with syntax for types. Learn why TypeScript is becoming the go-to choice for modern web applications.\n\nAt its core, TypeScript adds optional static typing to JavaScript. This means you can declare the type of variables, function parameters, and return values, catching errors at compile time rather than runtime.\n\nInterfaces and type aliases allow you to define the shape of objects, making your code self-documenting and easier to refactor. Generics take this further, letting you write reusable, type-safe functions and data structures.\n\nAdopting TypeScript in an existing project is incremental — you can start with a few files and expand coverage over time.`,
    created_at: "2026-03-23",
    author: mockUsers[2],
  },
  {
    blog_id: 4,
    title: "CSS Grid vs Flexbox",
    content: `CSS Grid and Flexbox are two of the most powerful layout tools available to modern web developers. Understanding when to reach for each one is key to writing maintainable stylesheets.\n\nFlexbox excels at one-dimensional layouts — aligning items along a single row or column. It's ideal for navigation bars, button groups, and centering content.\n\nCSS Grid shines in two-dimensional layouts — arranging items in rows and columns simultaneously. Complex page layouts, dashboards, and card grids are natural fits.\n\nIn practice, the two are complementary. A Grid might define the overall page structure while Flexbox handles alignment within each grid cell.`,
    created_at: "2026-03-22",
    author: mockUsers[0],
  },
  {
    blog_id: 5,
    title: "Building Accessible Websites",
    content: `Web accessibility is crucial for creating inclusive digital experiences. Learn the key principles and practical steps to make your sites usable by everyone.\n\nThe Web Content Accessibility Guidelines (WCAG) provide a framework organized around four principles: perceivable, operable, understandable, and robust. Meeting these criteria ensures your site works for users with visual, auditory, motor, and cognitive differences.\n\nPractical steps include using semantic HTML elements, providing text alternatives for images, ensuring sufficient color contrast, and making all interactive elements keyboard-navigable.\n\nTools like axe, Lighthouse, and screen readers such as NVDA help you test and validate your accessibility efforts.`,
    created_at: "2026-03-21",
    author: mockUsers[1],
  },
  {
    blog_id: 6,
    title: "Modern JavaScript Features",
    content: `JavaScript has evolved significantly over the past decade. Explore modern features like arrow functions, async/await, optional chaining, and more that make everyday coding cleaner.\n\nES2015 (ES6) was the watershed moment — introducing classes, modules, destructuring, template literals, and the spread operator. These features transformed how JavaScript code is written and organized.\n\nAsync/await, introduced in ES2017, made asynchronous code readable by letting you write promise-based logic in a synchronous style. Error handling with try/catch became natural again.\n\nOptional chaining (?.) and nullish coalescing (??) are newer additions that elegantly handle deeply nested objects and default values without verbose null checks.`,
    created_at: "2026-03-20",
    author: mockUsers[2],
  },
];

export const mockComments: Comment[] = [
  {
    comment_id: 1,
    text: "Great introduction to React! Very helpful for beginners.",
    created_at: "2026-03-26",
    author: mockUsers[1],
    blog_id: 1,
  },
  {
    comment_id: 2,
    text: "I've been using React for a year now and still found this useful. Thanks!",
    created_at: "2026-03-26",
    author: mockUsers[2],
    blog_id: 1,
  },
  {
    comment_id: 3,
    text: "The section on server components really resonated with me. Great overview!",
    created_at: "2026-03-25",
    author: mockUsers[0],
    blog_id: 2,
  },
  {
    comment_id: 4,
    text: "TypeScript saved our team from so many runtime bugs. Totally worth the learning curve.",
    created_at: "2026-03-24",
    author: mockUsers[1],
    blog_id: 3,
  },
];