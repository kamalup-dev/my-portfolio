import { Box, Button, Container, Flex, Heading, Link, Stack, Text } from "@chakra-ui/react";
import { FaArrowDown, FaGithub, FaLinkedin } from "react-icons/fa";
import ProfileData from "../Data/ProfileData";

export default function Header() {
  return (
    <Box id="hero" minH="100vh" position="relative" overflow="hidden" pt="72px">
      <Box className="hero-grid" />
      <Container maxW="7xl" position="relative" minH="calc(100vh - 72px)" display="flex" alignItems="center" py={{ base: 16, md: 24 }}>
        <Stack spacing={8} maxW="820px">
          <Flex align="center" gap={3} color="blue.300" fontSize="sm" fontWeight="700" letterSpacing="0.16em" textTransform="uppercase">
            <Box w="44px" h="1px" bg="blue.300" />
            Full-stack engineer
          </Flex>
          <Heading as="h1" fontSize={{ base: "4xl", sm: "5xl", md: "7xl" }} lineHeight="0.95" letterSpacing="-0.045em">
            Building products
            <Text as="span" display="block" color="blue.300">that work beautifully.</Text>
          </Heading>
          <Text maxW="680px" color="gray.300" fontSize={{ base: "lg", md: "xl" }} lineHeight="1.8">
            {ProfileData.headerDesc}
          </Text>
          <Flex gap={4} wrap="wrap">
            <Button as="a" href="#projects" colorScheme="blue" size="lg" onClick={(event) => { event.preventDefault(); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }}>
              Explore my work
            </Button>
            <Button as="a" href={`mailto:${ProfileData.email}`} variant="outline" size="lg" borderColor="gray.600" color="white" _hover={{ borderColor: "blue.300", color: "blue.300" }}>
              Let&apos;s talk
            </Button>
          </Flex>
          <Flex gap={5} align="center" pt={4}>
            <Link href={ProfileData.linkedin} isExternal target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" color="gray.400" _hover={{ color: "blue.300" }}><FaLinkedin size={20} /></Link>
            <Link href={ProfileData.github} isExternal target="_blank" rel="noopener noreferrer" aria-label="GitHub" color="gray.400" _hover={{ color: "blue.300" }}><FaGithub size={20} /></Link>
            <Text color="gray.500" fontSize="sm">{ProfileData.location}</Text>
          </Flex>
        </Stack>
      </Container>
      <Link href="#about" position="absolute" bottom={8} left="50%" color="gray.500" _hover={{ color: "blue.300" }} aria-label="Scroll to about">
        <FaArrowDown />
      </Link>
    </Box>
  );
}
