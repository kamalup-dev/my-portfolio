import { Box, Container, Flex, Text } from "@chakra-ui/react";

export default function Footer() {
  return (
    <Box borderTop="1px solid" borderColor="whiteAlpha.100">
      <Container maxW="7xl" py={6}>
        <Flex direction={{ base: "column", sm: "row" }} justify="space-between" gap={2}>
          <Text color="gray.500" fontSize="sm">© {new Date().getFullYear()} Kamal Upadhyay</Text>
          <Text color="gray.600" fontSize="sm">Full Stack Developer · India</Text>
        </Flex>
      </Container>
    </Box>
  );
}
