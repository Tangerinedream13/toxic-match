import { useEffect, useState } from "react";
import {
  Badge,
  Box,
  Button,
  Container,
  Heading,
  Image,
  SimpleGrid,
  Text,
  VStack,
  Wrap,
  WrapItem,
} from "@chakra-ui/react";

function EpisodeCard({
  episodeLabel,
  title,
  subtitle,
  description,
  themes,
  onClick,
  isDisabled = false,
  buttonText,
}) {
  const themeList = Array.isArray(themes)
    ? themes
    : String(themes)
        .split(",")
        .map((theme) => theme.trim())
        .filter(Boolean);

  return (
    <Box
      bg="white"
      borderRadius="2xl"
      boxShadow="xl"
      overflow="hidden"
      transition="all 0.2s ease"
      h="100%"
      display="flex"
      flexDirection="column"
      _hover={{
        transform: isDisabled ? "none" : "translateY(-6px)",
        boxShadow: isDisabled ? "xl" : "2xl",
      }}
    >
      <Box position="relative" bg="white">
        <Box
          h={{ base: "180px", md: "210px" }}
          bg="linear-gradient(135deg, #fff1f6 0%, #fff8fb 48%, #fef2f2 100%)"
          display="flex"
          alignItems="center"
          justifyContent="center"
          px={6}
          textAlign="center"
        >
          <VStack spacing={1}>
            <Text fontSize="sm" color="pink.600" fontWeight="semibold">
              {episodeLabel}
            </Text>
            <Heading size="lg" color="gray.800">
              {title}
            </Heading>
            <Text color="pink.600" fontWeight="semibold">
              {subtitle}
            </Text>
          </VStack>
        </Box>
        <Badge
          position="absolute"
          top={4}
          left={4}
          bg="pink.500"
          color="white"
          px={3}
          py={1}
          borderRadius="full"
          boxShadow="md"
          textTransform="none"
        >
          {episodeLabel}
        </Badge>
      </Box>

      <VStack align="start" spacing={4} p={6} flex="1" w="full">
        <Box flex="1" w="full">
          <Text color="gray.600">{description}</Text>
        </Box>

        <Box w="full">
          <Text fontWeight="semibold" fontSize="sm" color="gray.600" mb={2}>
            Themes:
          </Text>

          <Wrap spacing={2}>
            {themeList.map((theme) => (
              <WrapItem key={theme}>
                <Badge
                  bg="pink.100"
                  color="pink.700"
                  px={2}
                  py={0.5}
                  borderRadius="full"
                  textTransform="none"
                  fontSize="0.7rem"
                  fontWeight="medium"
                >
                  {theme}
                </Badge>
              </WrapItem>
            ))}
          </Wrap>
        </Box>

        <Button
          bg="pink.500"
          color="white"
          _hover={{ bg: "pink.600" }}
          _active={{ bg: "pink.700" }}
          onClick={onClick}
          isDisabled={isDisabled}
          alignSelf="start"
        >
          {buttonText}
        </Button>
      </VStack>
    </Box>
  );
}

export default function Home({
  onStartEpisode1,
  onStartEpisode2,
  onStartEpisode3,
}) {
  const [story, setStory] = useState(null);

  useEffect(() => {
    fetch("/api/story")
      .then((response) => response.json())
      .then((data) => setStory(data))
      .catch(() => setStory(null));
  }, []);

  return (
    <Box bg="pink.50" px={6} py={{ base: 8, md: 12 }} minH="100vh">
      <Container maxW="6xl">
        <VStack spacing={10}>
          <Box
            w="full"
            maxW="4xl"
            mx="auto"
            bg="white"
            borderRadius="3xl"
            boxShadow="xl"
            border="1px solid"
            borderColor="pink.100"
            px={{ base: 6, md: 10 }}
            py={{ base: 8, md: 10 }}
          >
            <VStack spacing={5} textAlign="center">
              <Image
                src="/images/poison-paradise-hero"
                alt="Poisoned Paradise homepage preview"
                w="100%"
                maxW={{ base: "280px", md: "420px" }}
                h={{ base: "180px", md: "260px" }}
                objectFit="contain"
                objectPosition="center center"
              />

              <Badge colorScheme="pink" px={4} py={1.5} rounded="full">
                Romance • Deception • Social Engineering
              </Badge>

              <Heading
                fontSize={{ base: "4xl", md: "6xl" }}
                color="pink.700"
                lineHeight="shorter"
              >
                Poisoned Paradise
              </Heading>

              <Text
                fontSize={{ base: "lg", md: "2xl" }}
                color="gray.700"
                maxW="3xl"
              >
                An episode-based AI security story about poisoned matches,
                social engineering, and choosing trust only after you verify the
                evidence.
              </Text>

              <Text color="gray.600" maxW="2xl">
                Gemma and Rex are pulled into a manipulated dating algorithm,
                then force the attacker to rely on traceable decoys,
                corroborated evidence, and monitored telemetry instead of
                deception.
              </Text>
            </VStack>
          </Box>

          <VStack spacing={4} textAlign="center" maxW="2xl">
            <Heading size="xl" color="pink.700">
              How It Works
            </Heading>
            <Text color="gray.600">
              Play through each episode, make choices, and click highlighted
              terms to learn how poisoned data, trust manipulation, and audit
              trails work in context.
            </Text>
          </VStack>

          <SimpleGrid
            columns={{ base: 1, md: 3 }}
            spacing={8}
            w="full"
            alignItems="stretch"
          >
            <EpisodeCard
              episodeLabel="Episode 1"
              title="The Perfect Match"
              subtitle="The Pairing"
              description="Gemma keeps getting matched with Rex as the algorithm pushes suspiciously specific trust questions about his work, passwords, and security habits."
              themes="data poisoning, provenance, trust"
              onClick={onStartEpisode1}
              buttonText="Play Episode 1"
            />

            <EpisodeCard
              episodeLabel="Episode 2"
              title="Trouble in Paradise"
              subtitle="Countermeasure"
              description="Gemma realizes the romance is a social-engineering operation, tells Rex the truth, and they start feeding the operative fake credentials and decoy files."
              themes="social engineering, honeytokens, traceability"
              onClick={onStartEpisode2}
              buttonText="Play Episode 2"
            />

            <EpisodeCard
              episodeLabel="Episode 3"
              title="The Final Recalculation"
              subtitle="Damage Control"
              description="Cyber Steel’s monitoring exposes the attack path, and Gemma and Rex reveal they used the poisoned match to expose the operative instead of each other."
              themes="monitoring, corroboration, trust repair"
              onClick={onStartEpisode3}
              isDisabled={!onStartEpisode3}
              buttonText={onStartEpisode3 ? "Play Episode 3" : "Coming Soon"}
            />
          </SimpleGrid>

          <Box
            w="full"
            bg="white"
            borderRadius="2xl"
            boxShadow="lg"
            p={6}
            mt={{ base: 4, md: 8 }}
          >
            <VStack align="start" spacing={3}>
              <Heading size="md" color="pink.700">
                Learning Structure
              </Heading>
              <Text color="gray.700">
                Poisoned Paradise uses story-driven choices, red-flag
                recognition, and click-to-define cybersecurity vocabulary to
                make social engineering easier to recognize.
              </Text>
              <Text color="gray.600">
                The goal is to make cybersecurity awareness memorable,
                approachable, and useful in real life.
              </Text>
            </VStack>
          </Box>

          <Box
            w="full"
            bg="white"
            borderRadius="2xl"
            boxShadow="lg"
            p={6}
            border="1px solid"
            borderColor="pink.100"
          >
            <VStack align="start" spacing={4}>
              <Heading size="md" color="pink.700">
                Academic Foundation
              </Heading>

              <Text color="gray.700">
                Poisoned Paradise is grounded in research on data poisoning,
                adversarial machine learning, and backdoor attacks against
                trained models. These sources helped shape the story’s central
                premise — a matchmaking algorithm that has been deliberately
                manipulated — along with its vocabulary, red flags, and
                interactive choices.
              </Text>

              <Text color="gray.600">
                Biggio, Nelson, and Laskov demonstrated that an attacker who can
                inject crafted training data can deliberately shift a model’s
                decision boundary to produce a chosen outcome.{" "}
                <Text as="span" color="pink.600" fontWeight="bold">
                  [1]
                </Text>{" "}
                This foundational poisoning-attack research supports the
                project’s premise that the Matchmaker’s compatibility scores
                could be deliberately skewed rather than naturally biased.
              </Text>

              <Text color="gray.600">
                Gu, Dolan-Gavitt, and Garg showed how a backdoor can be hidden
                inside a model during training and later triggered on
                attacker-chosen inputs while the model still performs normally
                otherwise.{" "}
                <Text as="span" color="pink.600" fontWeight="bold">
                  [2]
                </Text>{" "}
                This helped shape the idea that the villa’s algorithm could look
                trustworthy on the surface while quietly serving a hidden
                objective.
              </Text>

              <Text color="gray.600">
                Shafahi et al. introduced clean-label poisoning attacks that
                target a single individual’s outcome without degrading the
                model’s overall performance or requiring control over labeling.
                <Text as="span" color="pink.600" fontWeight="bold">
                  {" "}
                  [3]
                </Text>{" "}
                This supports the project’s focus on how Gemma and Rex could be
                singled out and targeted while the matchmaking system appeared
                to work correctly for everyone else.
              </Text>

              <Text color="gray.600">
                NIST’s adversarial machine learning taxonomy defines and
                organizes poisoning, backdoor, and evasion attacks alongside
                corresponding mitigations and monitoring strategies.{" "}
                <Text as="span" color="pink.600" fontWeight="bold">
                  [4]
                </Text>{" "}
                This helped inform the project’s vocabulary and its final act,
                where monitoring and traceable decoys are used to expose the
                operative behind the poisoned match.
              </Text>

              <VStack align="start" spacing={2} w="full" pt={1}>
                <Text fontSize="sm" color="gray.600">
                  <Text as="span" color="pink.600" fontWeight="bold">
                    [1]
                  </Text>{" "}
                  Biggio, B., Nelson, B., & Laskov, P. (2012).{" "}
                  <em>Poisoning attacks against support vector machines.</em>{" "}
                  Proceedings of the 29th International Conference on Machine
                  Learning (ICML 2012).{" "}
                  <Text
                    as="a"
                    href="https://doi.org/10.48550/arXiv.1206.6389"
                    target="_blank"
                    rel="noopener noreferrer"
                    color="gray.600"
                  >
                    https://doi.org/10.48550/arXiv.1206.6389
                  </Text>
                </Text>

                <Text fontSize="sm" color="gray.600">
                  <Text as="span" color="pink.600" fontWeight="bold">
                    [2]
                  </Text>{" "}
                  Gu, T., Dolan-Gavitt, B., & Garg, S. (2019).{" "}
                  <em>
                    BadNets: Identifying vulnerabilities in the machine learning
                    model supply chain.
                  </em>{" "}
                  arXiv.{" "}
                  <Text
                    as="a"
                    href="https://doi.org/10.48550/arXiv.1708.06733"
                    target="_blank"
                    rel="noopener noreferrer"
                    color="gray.600"
                  >
                    https://doi.org/10.48550/arXiv.1708.06733
                  </Text>
                </Text>

                <Text fontSize="sm" color="gray.600">
                  <Text as="span" color="pink.600" fontWeight="bold">
                    [3]
                  </Text>{" "}
                  Shafahi, A., Huang, W. R., Najibi, M., Suciu, O., Studer, C.,
                  Dumitras, T., & Goldstein, T. (2018).{" "}
                  <em>
                    Poison frogs! Targeted clean-label poisoning attacks on
                    neural networks.
                  </em>{" "}
                  Advances in Neural Information Processing Systems (NeurIPS
                  2018).{" "}
                  <Text
                    as="a"
                    href="https://doi.org/10.48550/arXiv.1804.00792"
                    target="_blank"
                    rel="noopener noreferrer"
                    color="gray.600"
                  >
                    https://doi.org/10.48550/arXiv.1804.00792
                  </Text>
                </Text>

                <Text fontSize="sm" color="gray.600">
                  <Text as="span" color="pink.600" fontWeight="bold">
                    [4]
                  </Text>{" "}
                  Vassilev, A., Oprea, A., Fordyce, A., & Andersen, H. (2024).{" "}
                  <em>
                    Adversarial machine learning: A taxonomy and terminology of
                    attacks and mitigations
                  </em>{" "}
                  (NIST AI 100-2e2023). National Institute of Standards and
                  Technology.{" "}
                  <Text
                    as="a"
                    href="https://doi.org/10.6028/NIST.AI.100-2e2023"
                    target="_blank"
                    rel="noopener noreferrer"
                    color="gray.600"
                  >
                    https://doi.org/10.6028/NIST.AI.100-2e2023
                  </Text>
                </Text>
              </VStack>
            </VStack>
          </Box>

          <Box
            w="full"
            bg="white"
            borderRadius="2xl"
            boxShadow="lg"
            p={6}
            border="1px solid"
            borderColor="pink.100"
          >
            <VStack align="start" spacing={3}>
              <Heading size="md" color="pink.700">
                Episode Overview
              </Heading>
              <Text color="gray.700">
                The three episodes follow a poisoned match, a deliberate counter
                deception, and a final recalculation that exposes the operative.
              </Text>
              <Text color="gray.600">
                Each episode keeps the drama of a reality dating show while
                teaching learners to verify provenance, preserve evidence, and
                use corroborated signals before trusting what looks convincing.
              </Text>
            </VStack>
          </Box>

          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4} w="full">
            {story?.episodes?.map((episode) => (
              <Box
                key={episode.id}
                borderWidth="1px"
                borderRadius="md"
                px={4}
                py={3}
                bg="white"
                borderColor="pink.100"
                textAlign="left"
              >
                <Text fontWeight="bold" color="pink.700">
                  Episode {episode.id}
                </Text>
                <Text fontSize="sm" fontWeight="semibold" color="gray.700">
                  {episode.name}
                </Text>
                <Text fontSize="xs" mt={1} color="gray.500">
                  {episode.description}
                </Text>
              </Box>
            ))}
          </SimpleGrid>
        </VStack>
      </Container>
    </Box>
  );
}
