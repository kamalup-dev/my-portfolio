import { Badge, Box, Container, Flex, Heading, SimpleGrid, Text } from "@chakra-ui/react";
import ProjectsData from "../Data/ProjectsData";

export default function Projects() {
  return (
    <Box id="projects" py={{ base: 20, md: 28 }} bg="gray.950">
      <Container maxW="7xl">
        <Text className="section-kicker">03 / WORK</Text>
        <Heading mt={5} fontSize={{ base: "3xl", md: "5xl" }} letterSpacing="-0.03em">Products I&apos;ve helped build</Heading>
        <SimpleGrid columns={{ base: 1, md: 2 }} gap={5} mt={{ base: 12, md: 16 }}>
          {ProjectsData.map((project, index) => (
            <Box key={project.name} className="project-card" p={{ base: 6, md: 8 }} minH="390px" display="flex" flexDirection="column" justify="space-between">
              <Flex justify="space-between" color="gray.600" fontFamily="mono">
                <Text>0{index + 1}</Text>
                <Text>{project.period}</Text>
              </Flex>
              <Box mt={10}>
                <Heading size="xl">{project.name}</Heading>
                <Text mt={4} color="gray.300" lineHeight="1.8">{project.description}</Text>
                <Box mt={5} pl={4} borderLeft="2px solid" borderColor="orange.400">
                  {project.highlights.map((highlight) => <Text key={highlight} color="gray.400" fontSize="sm" mt={1}>{highlight}</Text>)}
                </Box>
              </Box>
              <Flex mt={8} gap={2} wrap="wrap">
                {project.badges.map((badge) => <Badge key={badge} bg="whiteAlpha.100" color="orange.200" px={3} py={1}>{badge}</Badge>)}
              </Flex>
            </Box>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
