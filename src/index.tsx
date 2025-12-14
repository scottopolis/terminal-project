import React, { useState } from 'react';
import { render, Box, Text, useInput } from 'ink';

/**
 * Counter Component
 * This is our main app component - like a function that returns UI
 */
function Counter() {
  // useState is a "hook" that lets us store data
  // count is the current value, setCount is a function to update it
  const [count, setCount] = useState(0);

  // useInput handles keyboard input
  // It runs this function whenever a key is pressed
  useInput((input, key) => {
    if (input === 'q') {
      // Exit the app when 'q' is pressed
      process.exit(0);
    }

    if (key.upArrow || input === '+') {
      // Increase count when up arrow or + is pressed
      setCount(count + 1);
    }

    if (key.downArrow || input === '-') {
      // Decrease count when down arrow or - is pressed
      setCount(count - 1);
    }

    if (input === 'r') {
      // Reset to 0 when 'r' is pressed
      setCount(0);
    }
  });

  // This is JSX - it looks like HTML but it's TypeScript/JavaScript
  // It describes what should be displayed in the terminal
  return (
    <Box flexDirection="column" padding={1}>
      <Text bold color="cyan">
        Interactive Counter App
      </Text>

      <Box marginTop={1}>
        <Text>Current Count: </Text>
        <Text bold color={count >= 0 ? 'green' : 'red'}>
          {count}
        </Text>
      </Box>

      <Box marginTop={1} flexDirection="column">
        <Text dimColor>Controls:</Text>
        <Text dimColor>  ↑ / + : Increment</Text>
        <Text dimColor>  ↓ / - : Decrement</Text>
        <Text dimColor>  r : Reset</Text>
        <Text dimColor>  q : Quit</Text>
      </Box>
    </Box>
  );
}

// render() starts the app and displays our Counter component
render(<Counter />);
