import {
  Box,
  Button,
  Container,
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerOverlay,
  Flex,
  IconButton,
  Link,
  Stack,
  Text,
  useDisclosure,
  useMediaQuery,
} from "@chakra-ui/react";
import { HamburgerIcon } from "@chakra-ui/icons";
import ProfileData from "../Data/ProfileData";

const links = [
  ["About", "about"],
  ["Experience", "experience"],
  ["Projects", "projects"],
  ["Contact", "contact"],
];

export default function Nav() {
  const [isDesktop] = useMediaQuery("(min-width: 48em)");
  const { isOpen, onOpen, onClose } = useDisclosure();
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    onClose();
  };

  return (
    <Box as="header" position="fixed" top={0} w="100%" zIndex={20} className="nav-shell">
      <Container maxW="7xl" h="72px" display="flex" alignItems="center" justifyContent="space-between">
        <Link href="#hero" _hover={{ textDecoration: "none" }}>
          <Flex align="center" gap={3}>
            <Flex w="38px" h="38px" border="1px solid" borderColor="orange.400" align="center" justify="center" color="orange.300" fontWeight="800">
              {ProfileData.logo}
            </Flex>
            <Text fontWeight="700" letterSpacing="0.08em" fontSize="sm" color="white">
              {ProfileData.headerName.toUpperCase()}
            </Text>
          </Flex>
        </Link>
        {isDesktop ? (
          <Stack direction="row" spacing={1}>
            {links.map(([label, id]) => (
              <Button key={id} variant="ghost" size="sm" onClick={() => scrollTo(id)} color="gray.300" _hover={{ color: "orange.300", bg: "whiteAlpha.100" }}>
                {label}
              </Button>
            ))}
            <Button as="a" href={`mailto:${ProfileData.email}`} size="sm" ml={3} variant="outline" colorScheme="orange" borderColor="orange.400">
              Get in touch
            </Button>
          </Stack>
        ) : (
          <IconButton aria-label="Open menu" icon={<HamburgerIcon />} onClick={onOpen} variant="ghost" color="white" />
        )}
      </Container>
      <Drawer placement="top" onClose={onClose} isOpen={isOpen}>
        <DrawerOverlay />
        <DrawerContent bg="gray.950">
          <DrawerBody py={5}>
            {links.map(([label, id]) => (
              <Button key={id} variant="ghost" w="100%" justifyContent="flex-start" onClick={() => scrollTo(id)} color="gray.200">
                {label}
              </Button>
            ))}
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </Box>
  );
}
