# Claude Code Introduction Course

## Chapter 1: Getting Started with Claude Code

Welcome to the Claude Code introduction course! This practical workshop will introduce you to Claude, Anthropic's AI assistant designed specifically for software development. You'll learn core interaction techniques, prompt engineering basics, and real-world applications across coding, debugging, and project management tasks.

**Prerequisites:** None - suitable for beginners with no prior AI experience required.

---

## Slide 1: What is Claude Code?

• AI-powered command-line assistant for developers
• Direct integration with your local development environment
• Built by Anthropic specifically for software engineering tasks
• Works with any programming language and framework
• Understands your entire codebase, not just individual files

---

## Slide 2: Live Demo - Debug Python Script

**Show the buggy user_profile.py script**
• Script crashes with KeyError when user doesn't exist
• Demonstrate: `claude` → "Find and fix the bug in user_profile.py"
• Watch Claude analyze, identify issues, and implement fixes
• Show the corrected code with proper error handling
• **Key point**: No copy/paste needed - direct file editing

### Demo Script (user_profile.py)
```python
# user_profile.py
def get_user_info(users, user_id):
    """Get user information by ID"""
    user = users[user_id]  # Bug: KeyError if user_id doesn't exist
    return f"Name: {user['name']}, Email: {user['email']}"

def calculate_discount(user_type, amount):
    """Calculate discount based on user type"""
    discounts = {
        'premium': 0.20,
        'regular': 0.10
    }
    discount_rate = discounts[user_type]  # Bug: KeyError for invalid user_type
    return amount * discount_rate

# Test data
users_db = {
    1: {'name': 'Alice', 'email': 'alice@example.com'},
    2: {'name': 'Bob', 'email': 'bob@example.com'}
}

# This will crash
print(get_user_info(users_db, 3))  # User ID 3 doesn't exist
print(calculate_discount('student', 100))  # 'student' type not in discounts
```

**The bugs:**
1. `KeyError` when accessing non-existent user ID
2. `KeyError` when user_type isn't in the discounts dictionary

---

## Slide 3: Claude Code vs Web Claude

### Claude Code (Development)
• Direct file system access and editing
• Runs tests, builds, installs packages
• Multi-file project understanding
• Git integration and terminal commands

### Web Claude (Ideas & Learning)
• General conversations and brainstorming
• Quick code snippets and prototypes
• No local setup required
• Good for research and planning

### Bottom Line
**Claude Code = Production development**
**Web Claude = Ideas and prototypes**

---

## Slide 4: Best Practices - Do's & Don'ts

### DO's ✓
• **Be specific** - Provide clear context and detailed requirements
• **Iterate and refine** - Ask follow-up questions to improve responses
• **Verify outputs** - Review generated code, facts, and recommendations
• **Break down complex tasks** - Split large requests into smaller steps
• **Provide examples** - Show Claude what you want when possible
• **Ask for explanations** - Request reasoning behind suggestions

### DON'Ts ✗
• **Don't share sensitive data** - Avoid passwords, API keys, personal info
• **Don't assume perfection** - Always test and validate generated code
• **Don't be vague** - Avoid unclear or overly broad requests
• **Don't skip context** - Provide relevant background information
• **Don't trust blindly** - Cross-check important facts and decisions
• **Don't ignore limitations** - Understand Claude's knowledge cutoff and constraints

### Golden Rule
**Treat Claude as a knowledgeable collaborator, not an infallible oracle**

---

## Slide 5: Getting Started

### Installation

#### Linux Installation
```bash
# Download the installer
curl -fsSL https://claude.com/install.sh | sh

# Add to PATH (if needed)
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.bashrc
source ~/.bashrc

# Verify installation
claude --version
```

#### macOS Installation
```bash
# Using Homebrew (recommended)
brew install anthropics/claude/claude

# Or download directly
curl -fsSL https://claude.com/install.sh | sh

# Verify installation
claude --version
```

### First Setup
After installation on either platform:
```bash
claude auth login
```
Follow the prompts to authenticate with your Anthropic account.

### First Steps
• `claude auth login` - authenticate your account
• `cd your-project` - navigate to your codebase
• `claude` - start the assistant
• Try: "Explain this codebase" or "Add a new feature"

### Practical Examples

#### Example 1: Debug a Python Script
```bash
# Navigate to your project
cd my-python-app

# Start Claude Code and ask for help
claude

# In the chat:
"My script crashes with a KeyError. Can you find and fix the bug?"
```
Claude will analyze your code, identify the missing key handling, and fix it automatically.

#### Example 2: Add a New Feature
```bash
# In your React project
claude

# In the chat:
"Add a dark mode toggle to the navbar component"
```
Claude will:
- Find your navbar component
- Add the toggle functionality
- Update styling for dark/light themes
- Test the implementation

#### Example 3: Debug React Component
```bash
# Navigate to examples directory
cd examples
claude

# In the chat:
"Find and fix all the bugs in UserCard.jsx"
```

### React Demo Script (UserCard.jsx)
```jsx
import React, { useState, useEffect } from 'react';

const UserCard = ({ userId }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Bug 1: Missing dependency array causes infinite re-renders
    fetchUser();
  });

  const fetchUser = async () => {
    try {
      const response = await fetch(`/api/users/${userId}`);
      const userData = await response.json();
      setUser(userData);
      setLoading(false);
    } catch (error) {
      // Bug 2: Error not handled properly - loading state never cleared
      console.error('Error fetching user:', error);
    }
  };

  const handleFollow = () => {
    // Bug 3: Accessing nested property without null check
    if (user.profile.isFollowable) {
      console.log(`Following ${user.name}`);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="user-card">
      <img src={user.avatar} alt="User avatar" />
      <h3>{user.name}</h3>
      <p>{user.email}</p>
      <button onClick={handleFollow}>
        Follow
      </button>
    </div>
  );
};

export default UserCard;
```

**The React bugs:**
1. **Infinite re-renders** - `useEffect` missing dependency array
2. **Stuck loading state** - Error handling doesn't clear loading state
3. **Runtime crash** - Accessing `user.profile.isFollowable` without null checks

### Demo Commands for React Example

**Show the buggy code first:**
```bash
"Show me the UserCard.jsx file and explain what it does"
```

**Then identify the bugs:**
```bash
"Find and fix all the bugs in UserCard.jsx"
```

**What Claude Will Identify:**
- Framework-specific React patterns and anti-patterns
- Performance issues (infinite re-renders)
- Error handling problems
- Safe property access patterns
- React best practices

**Key Demo Points:**
- **No setup required** - just static code analysis
- **Framework-specific knowledge** - Claude understands React patterns
- **Multiple bug types** - Logic, performance, and runtime errors
- **Best practices** - Not just fixes, but proper React patterns

**Remember**: Claude Code is your AI pair programmer, not a magic solution - collaborate, verify, iterate!

---

## Bonus: Developer Wisdom

> "There are only two hard things in Computer Science: cache invalidation and naming things." - *Phil Karlton*

> "It works on my machine." - *Every developer ever*

> "Code never lies, comments sometimes do." - *Ron Jeffries*

> "First, solve the problem. Then, write the code." - *John Johnson*

> "Why do programmers prefer dark mode? Because light attracts bugs!" - *Anonymous*

---

## What's Next?

In the following chapters, we'll dive deeper into:
- Advanced prompting techniques
- Project-specific workflows
- Integration with popular development tools
- Troubleshooting common issues
- Real-world case studies

Ready to become more productive with your AI coding assistant? Let's continue!