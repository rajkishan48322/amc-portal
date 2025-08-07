import React from 'react';
import { Box, Flex, Image, Text } from '@chakra-ui/react';
import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import VendorDashboard from './pages/VendorDashboard';
import uiicLogo from './assets/uiic-logo.png';// Update path if needed

function App() {
  return (
    <Box minH="100vh" bg="#F9FAFB">
      <Flex
        as="header"
        align="center"
        justify="space-between"
        bg="#0054A6" // UIIC blue
        p={4}
        mb={6}
        color="white"
        boxShadow="md"
      >
        <Flex align="center">
          <Image src={uiicLogo} alt="UIIC Logo" boxSize="50px" mr={4} />
          <Text fontSize="xl" fontWeight="bold">
            United India Insurance Support Portal
          </Text>
        </Flex>
      </Flex>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/user" element={<UserDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/vendor" element={<VendorDashboard />} />
      </Routes>
    </Box>
  );
}

export default App;
