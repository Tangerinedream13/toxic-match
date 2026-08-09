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

export default function PlayAct2({ onBack, onGoEpisode3 }) {
  const [act, setAct] = useState(null);
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [activeTerm, setActiveTerm] = useState(null);

  useEffect(() => {
    fetch("/api/story/2")
      .then((response) => response.json())
      .then((data) => setAct(data))
      .catch(() => setAct(null));
  }, []);

  const vocabulary = act?.vocabulary || [];
  const activeEntry = vocabulary.find((item) => item.term === activeTerm);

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
                <Badge colorScheme="pink">Episode 2</Badge>
                <Badge colorScheme="purple">Situationship</Badge>
              </HStack>

              <Heading size="lg">{act?.name || "Trouble in Paradise"}</Heading>

              <Text color="gray.500" fontSize="sm">
                Gemma and Rex decide to feed the operative believable decoys.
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
                Episode 2
              </Text>
              <Heading size="lg" color="gray.800">
                {act?.name || "Trouble in Paradise"}
              </Heading>
              <Text color="pink.600" fontWeight="semibold">
                Situationship
              </Text>
            </VStack>
          </Box>

          <Stack gap={3}>
            <Text color="gray.700">
              {act?.intro ||
                "Gemma realizes the dating game is a social-engineering trap, tells Rex the truth, and they start feeding the operative fake credentials and decoy files."}
            </Text>
          </Stack>

          <Box>
            <Text fontWeight="semibold" color="gray.700" mb={2}>
              Vocabulary
            </Text>

            <Box display="flex" flexWrap="wrap" gap={2}>
              {vocabulary.map((item) => {
                const isSelected = activeTerm === item.term;

                return (
                  <Badge
                    key={item.term}
                    colorScheme="red"
                    variant={isSelected ? "solid" : "subtle"}
                    px={3}
                    py={1}
                    borderRadius="full"
                    cursor="pointer"
                    onClick={() =>
                      setActiveTerm((prev) =>
                        prev === item.term ? null : item.term,
                      )
                    }
                  >
                    {item.term}
                  </Badge>
                );
              })}
            </Box>

            {activeEntry ? (
              <Box
                mt={3}
                bg="gray.50"
                border="1px solid"
                borderColor="gray.200"
                borderRadius="lg"
                p={4}
              >
                <Text
                  fontWeight="bold"
                  color="gray.800"
                  textTransform="capitalize"
                >
                  {activeEntry.term}
                </Text>
                <Text color="gray.700" mt={1}>
                  {activeEntry.definition}
                </Text>
              </Box>
            ) : (
              <Text color="gray.500" fontSize="sm" mt={2}>
                Click a vocabulary term to see its definition.
              </Text>
            )}
          </Box>

          <Box
            bg="pink.50"
            borderRadius="xl"
            p={4}
            border="1px solid"
            borderColor="pink.100"
          >
            <Text fontWeight="bold" color="pink.700">
              What you learn
            </Text>
            <Text color="gray.700">
              {selectedChoice === "audit" && act?.lesson}
              {selectedChoice === "screenshot" && act?.lesson}
              {!selectedChoice &&
                "Traceable bait can expose an attacker when the information looks useful enough to be acted on."}
            </Text>
          </Box>

          <Box borderTop="1px solid" borderColor="gray.200" />

          <Stack gap={3}>
            <Button variant="ghost" colorScheme="gray" onClick={onBack}>
              ← Back
            </Button>

            <Text fontWeight="semibold" color="gray.700">
              How should they counter the attack?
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
            <Button
              colorScheme="purple"
              size="lg"
              onClick={onGoEpisode3}
              disabled={!selectedChoice}
            >
              Reveal Episode 3
            </Button>
          </VStack>
        </Stack>
      </Box>
    </Box>
  );
}
