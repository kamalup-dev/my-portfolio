import { Box, Button, Container, Heading, Link, Text } from "@chakra-ui/react";
import { FaEnvelope, FaLinkedin } from "react-icons/fa";
import ProfileData from "../Data/ProfileData";

export default function Contact() {
  return (
    <Box id="contact" py={{ base: 20, md: 28 }} borderTop="1px solid" borderColor="whiteAlpha.100">
      <Container maxW="7xl">
        <Text className="section-kicker">04 / CONTACT</Text>
        <Heading mt={5} maxW="850px" fontSize={{ base: "4xl", md: "7xl" }} lineHeight="1" letterSpacing="-0.045em">
          Have a product to build?
        </Heading>
        <Text mt={7} color="gray.300" fontSize={{ base: "lg", md: "xl" }} maxW="650px">
          {ProfileData.contact}
        </Text>
        <Box mt={10} display="flex" gap={4} flexWrap="wrap">
          <Button as="a" href={`mailto:${ProfileData.email}`} leftIcon={<FaEnvelope />} colorScheme="orange" size="lg">Email me</Button>
          <Button as="a" href={ProfileData.linkedin} isExternal target="_blank" rel="noopener noreferrer" leftIcon={<FaLinkedin />} variant="outline" size="lg" borderColor="gray.600">LinkedIn</Button>
        </Box>
        <Text mt={8} color="gray.500">{ProfileData.phone} · {ProfileData.email}</Text>
        <Link href={ProfileData.github} isExternal target="_blank" rel="noopener noreferrer" color="orange.300" fontSize="sm" mt={3} display="inline-block">github.com/kamalup-dev</Link>
      </Container>
    </Box>
  );
}
