import React from 'react';

import { Box, Button, Flex, Heading, Input, Stack } from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();

  return (
    <Flex align="center" justify="center" minH="60vh">
      <Box
        bg="white"
        p={8}
        rounded="lg"
        boxShadow="lg"
        width="100%"
        maxW="sm"
      >
        <Heading size="lg" color="#0054A6" mb={6} textAlign="center">
          UIIC Portal Login
        </Heading>
        {/* Make sure Stack is imported above */}
        <Stack spacing={4}>
          <Input placeholder="Username" />
          <Input type="password" placeholder="Password" />
          <Button
            colorScheme="blue"
            bg="#0054A6"
            _hover={{ bg: '#003d80' }}
            onClick={() => navigate('/admin')}
          >
            Admin Login
          </Button>
          <Button
            colorScheme="blue"
            bg="#0054A6"
            _hover={{ bg: '#003d80' }}
            onClick={() => navigate('/user')}
          >
            User Login
          </Button>
          <Button
            colorScheme="blue"
            bg="#0054A6"
            _hover={{ bg: '#003d80' }}
            onClick={() => navigate('/vendor')}
          >
            Vendor Login
          </Button>
        </Stack>
      </Box>
    </Flex>
  );
};


export default Login;
