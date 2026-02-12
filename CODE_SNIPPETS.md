# 💻 Code Snippets & Examples Reference

## Quick Copy-Paste Guide for Common Customizations

---

## 🎨 Colors Reference

### Using in JSX
```jsx
// Text color
<p className="text-neon-cyan">Cyan text</p>
<p className="text-neon-purple">Purple text</p>
<p className="text-neon-pink">Pink text</p>

// Background
<div className="bg-dark-bg dark:bg-dark-bg">Content</div>

// Gradient
<div className="bg-gradient-to-r from-neon-cyan to-neon-purple">
  Gradient background
</div>
```

### Tailwind Color Classes
```css
/* Text */
text-neon-cyan text-neon-purple text-neon-pink

/* Background */
bg-dark-bg bg-dark-surface bg-light-bg bg-light-surface

/* Border */
border-neon-cyan border-dark-border border-glass-dark

/* Shadows (Glow) */
shadow-glow-cyan shadow-glow-purple shadow-glow-pink
```

---

## 🎬 Animation Patterns

### Framer Motion Basic Animation
```jsx
import { motion } from 'framer-motion'

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
>
  Fades in and slides up
</motion.div>
```

### Typing Effect Pattern
```jsx
import { useState, useEffect } from 'react'

const [displayedText, setDisplayedText] = useState('')
const fullText = "Your text here"

useEffect(() => {
  let index = 0
  const interval = setInterval(() => {
    if (index < fullText.length) {
      setDisplayedText(fullText.slice(0, index + 1))
      index++
    } else {
      clearInterval(interval)
    }
  }, 30) // Change speed: lower = faster, higher = slower
  return () => clearInterval(interval)
}, [])

return <p>{displayedText}<span className="animate-pulse">|</span></p>
```

### Hover Effects Pattern
```jsx
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  onMouseEnter={() => setIsHovered(true)}
  onMouseLeave={() => setIsHovered(false)}
>
  Interactive Button
</motion.button>
```

### Infinite Scroll Animation
```jsx
<motion.div
  animate={{ x: -1000 }}
  transition={{
    duration: 25,
    repeat: Infinity,
    ease: 'linear',
  }}
>
  Scrolling content
</motion.div>
```

### 3D Tilt Effect
```jsx
<motion.div
  whileHover={{
    rotateX: 10,  // Tilt up/down
    rotateY: -10, // Tilt left/right
    scale: 1.05,  // Zoom
  }}
  style={{ perspective: '1000px' }}
>
  3D Tilt Card
</motion.div>
```

### In-View Animation (Scroll Triggered)
```jsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
>
  Animates when scrolled into view
</motion.div>
```

---

## 🌓 Theme Implementation

### Using Theme Hook
```jsx
import { useTheme } from '../context/ThemeContext'

export const MyComponent = () => {
  const { isDark, toggleTheme } = useTheme()
  
  return (
    <div>
      <p>{isDark ? 'Dark Mode' : 'Light Mode'}</p>
      <button onClick={toggleTheme}>Toggle</button>
    </div>
  )
}
```

### Dark Mode Utilities
```jsx
// Automatic with Tailwind
<div className="bg-white dark:bg-dark-surface">
  White in light mode, dark surface in dark mode
</div>

<p className="text-gray-900 dark:text-white">
  Dark text in light mode, white in dark mode
</p>
```

---

## 🪟 Glass Morphism Pattern

### Basic Glass Container
```jsx
<div className="glass p-6 rounded-2xl">
  Glass container with backdrop blur
</div>
```

### Small Glass Container
```jsx
<button className="glass-sm px-4 py-2 rounded-lg">
  Smaller glass button
</button>
```

### Custom Glass
```jsx
<div className="bg-glass-light dark:bg-glass-dark 
              backdrop-blur-md border border-glass-light 
              dark:border-glass-dark rounded-2xl p-6">
  Custom glass container
</div>
```

---

## 📋 Form Pattern

### Glass Input
```jsx
import { useState } from 'react'
import { motion } from 'framer-motion'

export const CustomForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
  }

  return (
    <motion.input
      whileFocus={{ scale: 1.02 }}
      type="text"
      name="name"
      value={formData.name}
      onChange={handleChange}
      className="w-full glass px-4 py-3 rounded-lg 
                 text-gray-900 dark:text-white 
                 focus:outline-none focus:ring-2 
                 focus:ring-neon-cyan"
      placeholder="Your name"
    />
  )
}
```

---

## 🔗 Component Export Pattern

### Creating a Component
```jsx
// src/components/MyComponent.jsx
import { motion } from 'framer-motion'

export const MyComponent = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      Component content
    </motion.div>
  )
}
```

### Using the Component
```jsx
// In App.jsx
import { MyComponent } from './components/MyComponent'

export default function App() {
  return (
    <div>
      <MyComponent />
    </div>
  )
}
```

---

## 🎯 Common Patterns

### Conditional Styling
```jsx
<div className={`
  glass p-6 rounded-lg
  ${isFocused ? 'ring-2 ring-neon-cyan' : ''}
  ${isDark ? 'bg-opacity-80' : 'bg-opacity-70'}
`}>
  Conditional styles
</div>
```

### Mapping Over Arrays
```jsx
const items = [
  { id: 1, title: 'Item 1', color: 'cyan' },
  { id: 2, title: 'Item 2', color: 'purple' },
]

{items.map((item) => (
  <motion.div
    key={item.id}
    whileHover={{ scale: 1.05 }}
    className={`text-neon-${item.color}`}
  >
    {item.title}
  </motion.div>
))}
```

### State Management
```jsx
const [count, setCount] = useState(0)
const [isOpen, setIsOpen] = useState(false)
const [selectedColor, setSelectedColor] = useState('cyan')

// Update state
setCount(count + 1)
setIsOpen(!isOpen)
setSelectedColor('purple')
```

---

## 🎨 Gradient Patterns

### Text Gradient
```jsx
<h1 className="gradient-text">
  Gradient colored text
</h1>
```

### Background Gradient
```jsx
<div className="bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink">
  Gradient background
</div>
```

### Custom Gradient
```jsx
<div className="bg-gradient-to-br from-blue-500 via-purple-400 to-pink-500">
  Custom gradient
</div>
```

---

## 📱 Responsive Pattern

### Responsive Grid
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {/* 1 column on mobile, 2 on tablet, 3 on desktop */}
  {items.map(item => <div key={item.id}>{item}</div>)}
</div>
```

### Responsive Text
```jsx
<h1 className="text-2xl md:text-4xl lg:text-5xl font-bold">
  Responsive heading
</h1>
```

### Hide/Show on Breakpoint
```jsx
<div className="hidden sm:block md:hidden">
  Show only on tablet
</div>
```

---

## 🎯 Button Patterns

### Glass Button
```jsx
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="glass px-6 py-3 rounded-lg 
             font-semibold text-neon-cyan 
             border-2 border-neon-cyan 
             hover:shadow-glow-cyan"
>
  Glass Button
</motion.button>
```

### Icon Button
```jsx
import { ExternalLink } from 'lucide-react'

<motion.button
  whileHover={{ scale: 1.1 }}
  className="glass p-2 rounded-lg"
>
  <ExternalLink size={20} />
</motion.button>
```

---

## 📊 Card Pattern

### Project Card
```jsx
<motion.div
  whileHover={{
    rotateX: 10,
    rotateY: -10,
    scale: 1.05,
  }}
  className="glass p-6 rounded-2xl"
>
  <h3 className="text-xl font-bold mb-2">Title</h3>
  <p className="text-gray-600 dark:text-gray-300 mb-4">
    Description
  </p>
  <div className="flex gap-2">
    {tags.map(tag => (
      <span key={tag} className="text-xs bg-glass-light 
                                dark:bg-glass-dark px-2 py-1 
                                rounded-full">
        {tag}
      </span>
    ))}
  </div>
</motion.div>
```

---

## 🔄 Fetching Data Pattern

```jsx
import { useState, useEffect } from 'react'

export const DataComponent = () => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('api-endpoint')
        const result = await response.json()
        setData(result)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  if (loading) return <p>Loading...</p>
  if (error) return <p>Error: {error}</p>
  
  return <div>{/* Render data */}</div>
}
```

---

## 🎯 Lucide React Icons

### Common Icons Used
```jsx
import {
  Moon,           // Dark mode
  Sun,            // Light mode
  ArrowRight,     // CTA arrows
  ExternalLink,   // Open links
  Github,         // GitHub links
  Mail,           // Email
  Phone,          // Phone
  MapPin,         // Location
  Heart,          // Heart icon
} from 'lucide-react'

// Usage
<Sun size={20} className="text-neon-cyan" />
```

---

## 💾 LocalStorage Pattern

### Save Theme
```jsx
// In ThemeContext.jsx
localStorage.setItem('theme', isDark ? 'dark' : 'light')
```

### Load Theme
```jsx
const saved = localStorage.getItem('theme')
const isDark = saved ? saved === 'dark' : false
```

---

## 🎪 Marquee Pattern

### Infinite Marquee
```jsx
<div className="relative overflow-hidden">
  {/* Gradient masks */}
  <div className="absolute left-0 w-32 bg-gradient-to-r 
                  from-light-bg to-transparent z-10" />
  
  <motion.div
    animate={{ x: -1000 }}
    transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
    className="flex gap-8 w-max"
  >
    {items.map((item, i) => (
      <div key={`${item.id}-${i}`}>{item}</div>
    ))}
  </motion.div>
</div>
```

---

## 🚀 Performance Tips

### Lazy Import Components
```jsx
import { lazy, Suspense } from 'react'

const HeavyComponent = lazy(() => 
  import('./components/HeavyComponent')
)

// Usage
<Suspense fallback={<div>Loading...</div>}>
  <HeavyComponent />
</Suspense>
```

### Memoize Components
```jsx
import { memo } from 'react'

export const MyComponent = memo(() => {
  return <div>Component</div>
})
```

### useCallback for Functions
```jsx
import { useCallback } from 'react'

const handleClick = useCallback(() => {
  console.log('Clicked')
}, [])
```

---

## 📚 Full Example: Custom Section

```jsx
import { motion } from 'framer-motion'

export const MySection = () => {
  return (
    <div className="py-20">
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-5xl font-bold mb-4 gradient-text">
          My Section
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r 
                        from-neon-cyan to-neon-purple 
                        mx-auto rounded-full" />
      </motion.div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map((item) => (
          <motion.div
            key={item}
            whileHover={{ scale: 1.05 }}
            className="glass p-6 rounded-2xl"
          >
            <h3 className="text-xl font-bold mb-2">Item {item}</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Description for item {item}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
```

---

## 🎓 Learning Resources Used

- Framer Motion: Animations & interactions
- Tailwind CSS: Styling & responsive design
- React Hooks: State & effects
- Lucide React: Icons
- ES6+ Features: Modern JavaScript

---

**Copy-paste these patterns into your project and customize as needed!**
