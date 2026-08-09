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

export default function PlayAct1({ onGoHome, onGoEpisode2 }) {
  const [act, setAct] = useState(null);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [activeTerm, setActiveTerm] = useState(null);

  useEffect(() => {
    fetch("/api/story/1")
      .then((response) => response.json())
      .then((data) => setAct(data))
      .catch(() => setAct(null));
  }, []);

  const scenes = act?.scenes || [];
  const vocabulary = act?.vocabulary || [];
  const choices = act?.choices || [];
  const isStoryDone = sceneIndex >= scenes.length;
  const activeChoice = choices.find((choice) => choice.id === selectedChoice);
  const activeEntry = vocabulary.find((item) => item.term === activeTerm);

  const handleBack = () => {
    if (isStoryDone) {
      if (selectedChoice) {
        setSelectedChoice(null);
        return;
      }

      setSceneIndex((index) => index - 1);
      return;
    }

    if (sceneIndex === 0) {
      onGoHome();
      return;
    }

    setSceneIndex((index) => index - 1);
  };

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
                <Badge colorScheme="pink">Episode 1</Badge>
                <Badge colorScheme="purple">The Pairing</Badge>
              </HStack>

              <Heading size="lg">{act?.name || "The Perfect Match"}</Heading>

              <Text color="gray.500" fontSize="sm">
                A poisoned match keeps circling Gemma back to Rex.
              </Text>
            </VStack>

            <Button
              variant="outline"
              colorScheme="pink"
              borderRadius="full"
              onClick={onGoHome}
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
                Episode 1
              </Text>
              <Heading size="lg" color="gray.800">
                {act?.name || "The Perfect Match"}
              </Heading>
              <Text color="pink.600" fontWeight="semibold">
                The Pairing
              </Text>
            </VStack>
          </Box>

          {scenes.length > 0 && (
            <Stack gap={3}>
              {!isStoryDone && (
                <>
                  <Text color="gray.500" fontSize="xs" fontWeight="semibold">
                    Scene {sceneIndex + 1} of {scenes.length}
                  </Text>
                  <Text color="gray.700">{scenes[sceneIndex].text}</Text>
                  <HStack>
                    <Button
                      variant="ghost"
                      colorScheme="gray"
                      onClick={handleBack}
                    >
                      ← Back
                    </Button>
                    <Button
                      colorScheme="pink"
                      onClick={() => setSceneIndex((index) => index + 1)}
                    >
                      Continue
                    </Button>
                  </HStack>
                </>
              )}

              {isStoryDone &&
                scenes.map((scene) => (
                  <Text key={scene.id} color="gray.700">
                    {scene.text}
                  </Text>
                ))}
            </Stack>
          )}

          {isStoryDone && (
            <>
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

              {activeChoice ? (
                <Box
                  bg="purple.50"
                  borderRadius="xl"
                  p={4}
                  border="1px solid"
                  borderColor="purple.100"
                >
                  <Text fontWeight="bold" color="purple.700">
                    Outcome: {activeChoice.title}
                  </Text>
                  <Text color="gray.700" mt={1}>
                    {activeChoice.outcome}
                  </Text>
                  <Text color="gray.700" fontStyle="italic" mt={2}>
                    {activeChoice.lesson}
                  </Text>
                </Box>
              ) : (
                <Text color="gray.500" fontSize="sm">
                  Choose a path to see how a poisoned match can look convincing
                  while still being traceable back to its source.
                </Text>
              )}

              <Box borderTop="1px solid" borderColor="gray.200" />

              <VStack align="stretch" spacing={3}>
                <Button variant="ghost" colorScheme="gray" onClick={handleBack}>
                  ← Back
                </Button>

                <Text fontWeight="semibold" color="gray.700">
                  What should Gemma do next?
                </Text>

                {choices.map((choice) => (
                  <Button
                    key={choice.id}
                    colorScheme="pink"
                    variant="outline"
                    justifyContent="flex-start"
                    whiteSpace="normal"
                    h="auto"
                    py={4}
                    onClick={() => setSelectedChoice(choice.id)}
                  >
                    <Box textAlign="left">
                      <Text fontWeight="bold">{choice.title}</Text>
                      <Text fontSize="sm" mt={1} color="gray.500">
                        {choice.detail}
                      </Text>
                    </Box>
                  </Button>
                ))}

                <Button
                  colorScheme="purple"
                  onClick={onGoEpisode2}
                  isDisabled={!selectedChoice}
                >
                  Continue to Episode 2
                </Button>
              </VStack>
            </>
          )}
        </Stack>
      </Box>
    </Box>
  );
}
