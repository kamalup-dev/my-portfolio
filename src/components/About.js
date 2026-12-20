import { Box, Container, Heading, SimpleGrid, Text } from "@chakra-ui/react";
import ProfileData from "../Data/ProfileData";

const capabilities = [
  ["Frontend", "React.js, JavaScript, HTML5, CSS3, Tailwind CSS, Bootstrap, Vite"],
  ["Backend", "Node.js, Express.js, Python, Flask, Django, Java"],
  ["Data", "MySQL, PostgreSQL, MongoDB"],
  ["Platform", "AWS, GCP, Azure, Azure DevOps, CI/CD, REST APIs"],
];

export default function About() {
  return (
    <Box id="about" py={{ base: 20, md: 28 }} bg="gray.950">
      <Container maxW="7xl">
        <Text className="section-kicker">01 / ABOUT</Text>
        <SimpleGrid columns={{ base: 1, md: 2 }} gap={{ base: 10, md: 20 }} mt={5}>
          <Heading fontSize={{ base: "3xl", md: "5xl" }} lineHeight="1.1" letterSpacing="-0.03em">
            Engineering breadth,<br /><Text as="span" color="orange.300" fontFamily="'Instrument Serif', Georgia, serif" fontStyle="italic" fontWeight="400">product focus.</Text>
          </Heading>
          <Text color="gray.300" fontSize="lg" lineHeight="1.9">{ProfileData.about}</Text>
        </SimpleGrid>
        <SimpleGrid columns={{ base: 1, sm: 2, md: 4 }} gap={4} mt={{ base: 14, md: 20 }}>
          {capabilities.map(([title, items]) => (
            <Box key={title} className="capability-card" p={6}>
              <Text color="orange.300" fontWeight="800" letterSpacing="0.12em" fontSize="xs" textTransform="uppercase">{title}</Text>
              <Text mt={4} color="gray.300" fontSize="sm" lineHeight="1.7">{items}</Text>
            </Box>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
