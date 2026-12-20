import { Badge, Box, Container, Flex, Heading, ListItem, Text, UnorderedList } from "@chakra-ui/react";
import ExperienceData from "../Data/ExperienceData";

export default function Experience() {
  return (
    <Box id="experience" py={{ base: 20, md: 28 }} borderTop="1px solid" borderColor="whiteAlpha.100">
      <Container maxW="7xl">
        <Text className="section-kicker">02 / EXPERIENCE</Text>
        <Heading mt={5} fontSize={{ base: "3xl", md: "5xl" }} letterSpacing="-0.03em">Selected experience</Heading>
        <Box mt={{ base: 12, md: 16 }}>
          {ExperienceData.map((exp, index) => (
            <Flex key={`${exp.position}-${exp.duration}`} direction={{ base: "column", md: "grid" }} templateColumns="220px 1fr" gap={{ base: 5, md: 12 }} py={10} borderTop="1px solid" borderColor="whiteAlpha.200">
              <Box>
                <Text color="orange.300" fontWeight="700">{exp.duration}</Text>
                <Text color="gray.500" mt={2} fontSize="sm">{exp.location}</Text>
              </Box>
              <Box>
                <Flex justify="space-between" align="start" gap={4}>
                  <Box>
                    <Heading size="lg">{exp.position}</Heading>
                    <Text color="orange.300" mt={1} fontWeight="600">{exp.company}</Text>
                  </Box>
                  <Text color="gray.600" fontSize="sm" display={{ base: "none", md: "block" }}>0{index + 1}</Text>
                </Flex>
                <Text color="gray.400" mt={4}>{exp.summary}</Text>
                <UnorderedList mt={5} spacing={3} color="gray.300" pl={4}>
                  {exp.listItems.map((item) => <ListItem key={item}>{item}</ListItem>)}
                </UnorderedList>
                <Flex mt={6} gap={2} wrap="wrap">
                  {exp.badges.map((badge) => <Badge key={badge} variant="outline" colorScheme="orange" px={3} py={1}>{badge}</Badge>)}
                </Flex>
              </Box>
            </Flex>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
