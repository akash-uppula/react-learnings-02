# React Fundamentals Notes

# Rendering, Component Lifecycle, Lists & Keys, Events, Refs, Render Props, Higher Order Components

---

# Table of Contents

1. Rendering
2. Component Lifecycle
3. Lists and Keys
4. Events
5. Refs
6. Render Props
7. Higher Order Components (HOC)

---

# 1. Rendering

## What is Rendering?

Rendering is the process of React converting Components into UI that can be displayed in the browser.

When React executes a component and displays its JSX on the screen, it is called rendering.

---

## Example

```jsx
const App = () => {
  return <h1>Hello React</h1>;
};

export default App;
```

Output:

```txt
Hello React
```

React takes the JSX and displays it in the browser.

---

# Types of Rendering

## 1. Initial Rendering

The first time a component appears on the screen.

```jsx
const App = () => {
  return <h1>Welcome</h1>;
};
```

Flow:

```txt
Application Starts

↓

Component Executes

↓

UI Appears
```

---

## 2. Re-rendering

A component renders again when:

* State changes
* Props change
* Parent component re-renders

Example:

```jsx
import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>{count}</h1>

      <button
        onClick={() =>
          setCount(count + 1)
        }
      >
        Increment
      </button>
    </>
  );
};
```

Flow:

```txt
Render #1

Count = 0

↓

Click Button

↓

setCount(1)

↓

Render #2

Count = 1
```

---

# Virtual DOM

React uses a Virtual DOM.

Instead of directly updating the browser DOM:

```txt
React

↓

Virtual DOM

↓

Compare Changes

↓

Update Only Changed Elements
```

This makes React very fast.

---

# Reconciliation

Reconciliation is React's process of comparing:

```txt
Old Virtual DOM

vs

New Virtual DOM
```

and updating only what changed.

Example:

Old:

```html
<h1>0</h1>
```

New:

```html
<h1>1</h1>
```

React updates only:

```txt
0 → 1
```

instead of rebuilding the entire page.

---

# Rendering Triggers

React re-renders when:

### State Changes

```jsx
setCount(count + 1);
```

### Props Change

```jsx
<User name="Akash" />
```

↓

```jsx
<User name="John" />
```

### Parent Re-renders

```jsx
<App>
  <Child />
</App>
```

If App re-renders, Child usually re-renders too.

---

# 2. Component Lifecycle

Every React component goes through different stages.

```txt
Mounting

↓

Updating

↓

Unmounting
```

---

# Mounting

Component is created and added to the screen.

Example:

```jsx
<Profile />
```

When Profile appears:

```txt
Profile Mounted
```

---

# Updating

Component updates whenever:

* State changes
* Props change

Example:

```jsx
setCount(count + 1);
```

The component updates with new data.

---

# Unmounting

Component is removed from the screen.

Example:

```jsx
{
  showProfile && <Profile />;
}
```

When:

```jsx
setShowProfile(false);
```

Profile disappears.

```txt
Profile Unmounted
```

---

# Lifecycle Using useEffect

React Functional Components use:

```jsx
useEffect()
```

to handle lifecycle behavior.

---

## Mount Example

Runs only once.

```jsx
import { useEffect } from "react";

useEffect(() => {
  console.log("Mounted");
}, []);
```

Output:

```txt
Mounted
```

---

## Update Example

Runs whenever count changes.

```jsx
useEffect(() => {
  console.log("Count Updated");
}, [count]);
```

---

## Unmount Example

```jsx
useEffect(() => {
  console.log("Mounted");

  return () => {
    console.log("Unmounted");
  };
}, []);
```

Output:

```txt
Mounted

Component Removed

Unmounted
```

---

# Lifecycle Summary

```txt
Mount
  ↓
useEffect(..., [])

Update
  ↓
useEffect(..., [dependency])

Unmount
  ↓
Cleanup Function
```

---

# 3. Lists and Keys

Real applications often display collections of data.

Example:

```js
const users = [
  "Akash",
  "John",
  "Alex",
];
```

---

# Rendering Lists

```jsx
const users = [
  "Akash",
  "John",
  "Alex",
];

const App = () => {
  return (
    <ul>
      {users.map((user) => (
        <li>{user}</li>
      ))}
    </ul>
  );
};
```

Output:

```txt
Akash
John
Alex
```

---

# map()

React commonly uses:

```js
array.map()
```

to render lists.

Example:

```jsx
users.map((user) => (
  <li>{user}</li>
));
```

---

# Keys

React requires every list item to have a unique key.

Wrong:

```jsx
users.map((user) => (
  <li>{user}</li>
));
```

Warning:

```txt
Each child should have a unique key prop
```

---

Correct:

```jsx
users.map((user, index) => (
  <li key={index}>
    {user}
  </li>
));
```

---

Best Practice

```jsx
const users = [
  {
    id: 1,
    name: "Akash",
  },
  {
    id: 2,
    name: "John",
  },
];
```

```jsx
users.map((user) => (
  <li key={user.id}>
    {user.name}
  </li>
));
```

---

# Why Keys Matter

Without Keys:

```txt
React struggles to identify changes
```

With Keys:

```txt
React knows exactly
which item changed
```

Better Performance.

---

# 4. Events

Events allow users to interact with the application.

Examples:

```txt
Click
Change
Submit
Focus
Blur
Mouse Move
```

---

# onClick Event

```jsx
const handleClick = () => {
  alert("Button Clicked");
};

<button onClick={handleClick}>
  Click
</button>;
```

---

# Inline Event

```jsx
<button
  onClick={() =>
    alert("Hello")
  }
>
  Click
</button>
```

---

# onChange Event

```jsx
<input
  onChange={(e) =>
    console.log(
      e.target.value
    )
  }
/>
```

Used for forms and search inputs.

---

# onSubmit Event

```jsx
const handleSubmit = (e) => {
  e.preventDefault();

  console.log("Submitted");
};
```

```jsx
<form onSubmit={handleSubmit}>
  <button>
    Submit
  </button>
</form>
```

---

# Common React Events

| Event       | Purpose          |
| ----------- | ---------------- |
| onClick     | Button Click     |
| onChange    | Input Change     |
| onSubmit    | Form Submit      |
| onFocus     | Input Focus      |
| onBlur      | Input Lose Focus |
| onMouseMove | Mouse Movement   |
| onKeyDown   | Key Press        |

---

# Event Object

React passes an event object.

```jsx
const handleChange = (e) => {
  console.log(e.target.value);
};
```

e represents the event information.

---

# 5. Refs

## What is a Ref?

Ref stands for Reference.

Refs provide direct access to DOM elements.

---

# Why Use Refs?

Common Uses:

```txt
Focus Input

Scroll Elements

Play Videos

Store Mutable Values

Third-party Libraries
```

---

# Creating a Ref

```jsx
import { useRef } from "react";

const inputRef = useRef(null);
```

---

# Connecting Ref

```jsx
<input ref={inputRef} />
```

---

# Using Ref

```jsx
const focusInput = () => {
  inputRef.current.focus();
};
```

---

# Complete Example

```jsx
import { useRef } from "react";

const App = () => {
  const inputRef =
    useRef(null);

  const focusInput = () => {
    inputRef.current.focus();
  };

  return (
    <>
      <input ref={inputRef} />

      <button
        onClick={focusInput}
      >
        Focus Input
      </button>
    </>
  );
};

export default App;
```

---

# Ref vs State

| Ref                   | State             |
| --------------------- | ----------------- |
| Does not re-render    | Re-renders        |
| Stores DOM references | Stores UI data    |
| Mutable               | Reactive          |
| Accessed via current  | Accessed directly |

---

# 6. Render Props

## What is Render Props?

A pattern where a component shares logic through a function prop.

Definition:

```txt
A component receives
a function as a prop
and calls it to render UI.
```

---

# Example

```jsx
<MouseTracker
  render={(position) => (
    <h1>
      {position.x},
      {position.y}
    </h1>
  )}
/>
```

---

# Component

```jsx
const MouseTracker = ({
  render,
}) => {
  const [position,
    setPosition] =
    useState({
      x: 0,
      y: 0,
    });

  return render(position);
};
```

---

# Flow

```txt
Logic Stored Inside Component

↓

Position Data Generated

↓

render() Called

↓

UI Returned
```

---

# Benefits

```txt
Code Reuse

Logic Sharing

Flexible UI
```

---

# Drawbacks

```txt
Nested Functions

Harder Readability
```

Modern React often prefers:

```txt
Custom Hooks
```

instead.

---

# 7. Higher Order Components (HOC)

## What is a Higher Order Component?

A Higher Order Component is a function that:

```txt
Receives a Component

↓

Returns a New Component
```

---

# Syntax

```jsx
const hoc =
  (Component) => {
    return (
      props
    ) => {
      return (
        <Component
          {...props}
        />
      );
    };
  };
```

---

# Example

```jsx
const withLogger =
  (WrappedComponent) => {
    return (props) => {
      console.log(
        "Rendering"
      );

      return (
        <WrappedComponent
          {...props}
        />
      );
    };
  };
```

---

# Original Component

```jsx
const User = () => {
  return <h1>User</h1>;
};
```

---

# Enhanced Component

```jsx
const UserWithLogger =
  withLogger(User);
```

---

# Usage

```jsx
<UserWithLogger />
```

Output:

```txt
Rendering

User
```

---

# Real World HOC Examples

Authentication

```jsx
withAuth(Profile)
```

Logging

```jsx
withLogger(User)
```

Loading State

```jsx
withLoading(Dashboard)
```

Permissions

```jsx
withPermission(Admin)
```

Analytics

```jsx
withAnalytics(Page)
```

---

# HOC Flow

```txt
Component

↓

HOC

↓

Enhanced Component

↓

Render
```

---

# Quick Revision

## Rendering

```txt
Converting Components
into UI
```

---

## Component Lifecycle

```txt
Mount

↓

Update

↓

Unmount
```

---

## Lists

```jsx
users.map(...)
```

Render multiple items.

---

## Keys

```jsx
key={user.id}
```

Help React identify list items.

---

## Events

```jsx
onClick

onChange

onSubmit
```

Handle user interactions.

---

## Refs

```jsx
useRef()
```

Access DOM elements directly.

---

## Render Props

```jsx
<Component
 render={(data) => ...}
/>
```

Share logic using function props.

---

## Higher Order Components

```jsx
withLogger(User)
```

Enhance existing components.

---

# Chapter 2 Summary

After completing Chapter 2, you now understand:

✅ How React renders UI

✅ How components mount, update, and unmount

✅ How to display lists efficiently

✅ Why keys are important

✅ How to handle events

✅ How refs access DOM elements

✅ How Render Props share logic

✅ How HOCs enhance components

These concepts form the bridge between React fundamentals and advanced React development.
