import { useEffect, useState } from "react";
import {
  Badge,
  Box,
  Button,
  Heading,
  HStack,
  Stack,
  Text,
  VStack,
} from "@chakra-ui/react";

export default function PlayAct3({ onBack }) {
  const [act, setAct] = useState(null);
  const [selectedChoice, setSelectedChoice] = useState(null);

  useEffect(() => {
    fetch("/api/story/3")
      .then((response) => response.json())
      .then((data) => setAct(data))
      .catch(() => setAct(null));
  }, []);

  return (
    <Box minH="100vh" bg="pink.50" display="flex" justifyContent="center" p={6}>
      <Box
        w="full"
        maxW="3xl"
        bg="white"
        borderRadius="2xl"
        boxShadow="xl"
        p={6}
      >
        <Stack gap={5}>
          <HStack justify="space-between" align="start" wrap="wrap">
            <VStack align="start" spacing={2}>
              <HStack spacing={3} wrap="wrap">
                <Badge colorScheme="pink">Episode 3</Badge>
                <Badge colorScheme="purple">Damage Control</Badge>
              </HStack>

              <Heading size="lg">
                {act?.name || "The final recalculation exposes the operative."}
              </Heading>

              <Text color="gray.500" fontSize="sm">
                The monitored bait triggers the final reveal.
              </Text>
            </VStack>

            <Button
              variant="outline"
              colorScheme="pink"
              borderRadius="full"
              onClick={onBack}
            >
              🏠 Return Home
            </Button>
          </HStack>

          <Box
            borderRadius="2xl"
            overflow="hidden"
            border="1px solid"
            borderColor="pink.100"
            boxShadow="md"
            bg="linear-gradient(135deg, #fff1f6 0%, #fff8fb 48%, #fef2f2 100%)"
            display="flex"
            alignItems="center"
            justifyContent="center"
            px={6}
            py={{ base: 8, md: 10 }}
            textAlign="center"
          >
            <VStack spacing={1}>
              <Text fontSize="sm" color="pink.600" fontWeight="semibold">
                Episode 3
              </Text>
              <Heading size="lg" color="gray.800">
                {act?.name || "The Final Recalculation"}
              </Heading>
              <Text color="pink.600" fontWeight="semibold">
                Damage Control
              </Text>
            </VStack>
          </Box>

          <Stack gap={3}>
            <Text color="gray.700">
              {act?.intro ||
                "The fake credentials trigger Cyber Steel’s monitoring system, and Gemma and Rex reveal they were using the match to expose the operative instead of each other."}
            </Text>
          </Stack>

          <Box>
            <Text fontWeight="semibold" color="gray.700" mb={2}>
              Vocabulary
            </Text>

            <Box display="flex" flexWrap="wrap" gap={2}>
              <Badge colorScheme="pink" px={3} py={1} borderRadius="full">
                monitoring
              </Badge>
              <Badge colorScheme="pink" px={3} py={1} borderRadius="full">
                corroboration
              </Badge>
              <Badge colorScheme="pink" px={3} py={1} borderRadius="full">
                trust repair
              </Badge>
            </Box>
          </Box>

          <Box
            bg="pink.50"
            borderRadius="xl"
            p={4}
            border="1px solid"
            borderColor="pink.100"
          >
            <Text fontWeight="bold" color="pink.700">
              Final takeaway
            </Text>
            <Text color="gray.700">
              {selectedChoice === "investigate" && act?.lesson}
              {selectedChoice === "report" && act?.lesson}
              {!selectedChoice &&
                "When a countermeasure is traceable, the attacker becomes the one who is exposed."}
            </Text>
          </Box>

          <Stack gap={3}>
            <Text fontWeight="semibold" color="gray.700">
              What should happen in the final confrontation?
            </Text>

            {act?.choices?.map((choice) => (
              <Button
                key={choice.id}
                variant={selectedChoice === choice.id ? "solid" : "outline"}
                colorScheme="pink"
                onClick={() => setSelectedChoice(choice.id)}
                textAlign="left"
                justifyContent="flex-start"
                px={5}
                py={4}
                height="auto"
                whiteSpace="normal"
              >
                <Box textAlign="left">
                  <Text fontWeight="bold">{choice.title}</Text>
                  <Text fontSize="sm" mt={1} color="gray.500">
                    {choice.detail}
                  </Text>
                </Box>
              </Button>
            ))}
          </Stack>

          <VStack spacing={4}>
            <Button variant="outline" size="lg" onClick={onBack}>
              Return to the home screen
            </Button>
          </VStack>
        </Stack>
      </Box>
    </Box>
  );
}
