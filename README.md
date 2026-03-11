# 📝 My Notes App

A simple and elegant note-taking application built with React and Redux.

## ✨ Features

- ✅ Create new notes with title and content
- ✅ Edit existing notes via modal window
- ✅ Delete notes with confirmation
- ✅ Responsive grid layout
- ✅ Form validation
- ✅ Redux state management
- ✅ Beautiful UI with smooth animations

## 🛠️ Technologies Used

- **React** - UI library
- **Redux** - State management
- **CSS Modules** - Styling
- **Vite** - Build tool

## 📸 Screenshots

### Main Interface

![Main Interface](./screenshot.png)

### Edit Note Modal

![Edit Modal](./screenshot1.png)

## 📁 Project Structure

```
src/
├── components/
│   ├── header/          # App header
│   ├── main/            # Main container
│   ├── noteForm/        # Form to create notes
│   ├── noteList/        # List of all notes
│   ├── noteItem/        # Single note card
│   ├── editNoteModal/   # Modal for editing notes
│   └── ui/              # Reusable UI components
│       ├── button/
│       ├── input/
│       ├── textArea/
│       └── modal/
├── redux/
│   ├── actions.js       # Redux actions
│   ├── reducer.js       # Redux reducer
│   └── store.js         # Redux store
└── App.jsx              # Root component
```

## 🎨 Features in Detail

### Create Notes

- Fill in the title and content fields
- Click "Add Note" to save
- Form validation ensures no empty notes

### Edit Notes

- Click "Edit" button on any note
- Modal window opens with current note data
- Modify and save changes
- Click outside or press "Cancel" to close without saving

### Delete Notes

- Click "Delete" button on any note
- Confirmation dialog prevents accidental deletion
