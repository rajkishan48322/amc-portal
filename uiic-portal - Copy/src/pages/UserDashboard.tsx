import React, { useState } from 'react';
import {
  Box, Button, FormControl, FormLabel, Input, Select, Textarea, VStack
} from '@chakra-ui/react';

const designationOptions = [
  "Manager", "Officer", "Assistant", "Clerk", "Other"
];

const systemIssueTypes = [
  "System Slow", "Network Issue", "Booting Issue", "Blue Screen", "Power", "Monitor", "Port", "Keyboard", "Mouse"
];

const printerIssueTypes = [
  "Configuration", "Paper Jam", "USB Port", "Duplex Printing"
];

const UserDashboard = () => {
  const [issueType, setIssueType] = useState('');
  const [systemSubType, setSystemSubType] = useState('');
  const [printerSubType, setPrinterSubType] = useState('');
  const [otherIssue, setOtherIssue] = useState('');

  return (
    <Box maxW="lg" mx="auto" mt={8} p={8} boxShadow="lg" rounded="xl" bg="white">
      <form>
        <VStack spacing={5}>
          <FormControl isRequired>
            <FormLabel>Employee Number</FormLabel>
            <Input type="text" placeholder="Enter employee number" />
          </FormControl>
          <FormControl isRequired>
            <FormLabel>Employee Name</FormLabel>
            <Input type="text" placeholder="Enter employee name" />
          </FormControl>
          <FormControl isRequired>
            <FormLabel>Floor Number</FormLabel>
            <Input type="text" placeholder="Enter floor number" />
          </FormControl>
          <FormControl isRequired>
            <FormLabel>Department Name</FormLabel>
            <Input type="text" placeholder="Enter department name" />
          </FormControl>
          <FormControl isRequired>
            <FormLabel>Mobile Number</FormLabel>
            <Input type="tel" placeholder="Enter mobile number" />
          </FormControl>
          <FormControl isRequired>
            <FormLabel>Severity</FormLabel>
            <Select placeholder="Select severity">
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
              <option>Critical</option>
            </Select>
          </FormControl>
          <FormControl isRequired>
            <FormLabel>Designation</FormLabel>
            <Select placeholder="Select designation">
              {designationOptions.map(d => (
                <option key={d} value={d}>{d}</option>
              ))}
            </Select>
          </FormControl>
          <FormControl isRequired>
            <FormLabel>Issue Type</FormLabel>
            <Select
              placeholder="Select issue type"
              value={issueType}
              onChange={e => {
                setIssueType(e.target.value);
                setSystemSubType('');
                setPrinterSubType('');
                setOtherIssue('');
              }}
            >
              <option value="System">System</option>
              <option value="Printer">Printer</option>
              <option value="Other">Other</option>
            </Select>
          </FormControl>

          {/* Conditional Sub Type fields */}
          {issueType === "System" && (
            <FormControl isRequired>
              <FormLabel>System Issue Sub Type</FormLabel>
              <Select
                placeholder="Select system issue"
                value={systemSubType}
                onChange={e => setSystemSubType(e.target.value)}
              >
                {systemIssueTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </Select>
            </FormControl>
          )}

          {issueType === "Printer" && (
            <FormControl isRequired>
              <FormLabel>Printer Issue Sub Type</FormLabel>
              <Select
                placeholder="Select printer issue"
                value={printerSubType}
                onChange={e => setPrinterSubType(e.target.value)}
              >
                {printerIssueTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </Select>
            </FormControl>
          )}

          {issueType === "Other" && (
            <FormControl isRequired>
              <FormLabel>Other Issue (please specify)</FormLabel>
              <Textarea
                value={otherIssue}
                onChange={e => setOtherIssue(e.target.value)}
                placeholder="Describe your issue"
              />
            </FormControl>
          )}

          <Button colorScheme="blue" width="full" type="submit">
            Submit
          </Button>
        </VStack>
      </form>
    </Box>
  );
};

export default UserDashboard;
