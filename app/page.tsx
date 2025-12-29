/* eslint-disable react/no-array-index-key */
"use client";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Checkbox,
  Chip,
  CircularProgress,
  Container,
  Divider,
  FormControl,
  FormControlLabel,
  FormGroup,
  FormLabel,
  Grid2 as Grid,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Stack,
  TextField,
  Tooltip,
  Typography
} from "@mui/material";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import CloudUploadRoundedIcon from "@mui/icons-material/CloudUploadRounded";
import DirectionsRunRoundedIcon from "@mui/icons-material/DirectionsRunRounded";
import ElectricBoltRoundedIcon from "@mui/icons-material/ElectricBoltRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import VideoLibraryRoundedIcon from "@mui/icons-material/VideoLibraryRounded";
import { format, parseISO } from "date-fns";
import { useMemo, useState } from "react";
import { z } from "zod";
import { batchPublish } from "../lib/publisher";
import { PLATFORM_CONFIGS } from "../lib/constants";
import { generateReelPlan } from "../lib/storyGenerator";
import type { Platform, ReelPlan } from "../lib/types";

const formSchema = z.object({
  topic: z.string().min(3),
  campaignGoal: z.string().min(3),
  targetAudience: z.string().min(3),
  tone: z.enum(["educational", "entertaining", "inspirational", "persuasive"]),
  duration: z.enum(["15", "30", "45", "60"]),
  platforms: z
    .array(
      z.enum(["instagram", "facebook", "tiktok", "youtube", "snapchat", "linkedin"])
    )
    .min(1),
  callToAction: z.string().optional()
});

const defaultForm = {
  topic: "AI-powered content batching",
  campaignGoal: "Drive sign-ups for the new automation tool",
  targetAudience: "busy creators and marketers",
  tone: "educational" as const,
  duration: "30" as const,
  platforms: ["instagram", "tiktok", "youtube"] as Platform[],
  callToAction: "Start your free workflow trial today"
};

const platformOptions: { value: Platform; label: string }[] = Object.entries(
  PLATFORM_CONFIGS
).map(([key, config]) => ({
  value: key as Platform,
  label: config.label
}));

const toneOptions = [
  { value: "educational", label: "Educational" },
  { value: "entertaining", label: "Entertaining" },
  { value: "inspirational", label: "Inspirational" },
  { value: "persuasive", label: "Persuasive" }
];

export default function Page() {
  const [formState, setFormState] = useState(defaultForm);
  const [errors, setErrors] = useState<string[]>([]);
  const [plan, setPlan] = useState<ReelPlan | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [assetUrl, setAssetUrl] = useState("");
  const [publishResults, setPublishResults] = useState<ReturnType<typeof batchPublish> | null>(
    null
  );
  const [isPublishing, setIsPublishing] = useState(false);

  const platformBadges = useMemo(
    () =>
      plan?.platforms.map((platform) => (
        <Chip
          key={platform}
          icon={<VideoLibraryRoundedIcon fontSize="small" />}
          label={PLATFORM_CONFIGS[platform].label}
          color="primary"
          variant="outlined"
        />
      )) ?? [],
    [plan]
  );

  const handleGenerate = () => {
    setErrors([]);
    const parsed = formSchema.safeParse(formState);
    if (!parsed.success) {
      setErrors(parsed.error.issues.map((issue) => issue.message));
      return;
    }
    setIsGenerating(true);
    setTimeout(() => {
      const blueprint = generateReelPlan(parsed.data);
      setPlan(blueprint);
      setPublishResults(null);
      setIsGenerating(false);
    }, 450);
  };

  const handlePublish = () => {
    if (!plan) return;
    setIsPublishing(true);
    setTimeout(() => {
      const results = batchPublish(plan, assetUrl || "final-edit.mp4");
      setPublishResults(results);
      setIsPublishing(false);
    }, 600);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Stack spacing={3}>
        <Card elevation={0} sx={{ background: "linear-gradient(135deg,#ede9fe,#cffafe)" }}>
          <CardContent>
            <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems="center">
              <Box flex={1}>
                <Typography variant="h4" gutterBottom>
                  Agentic Reels Studio
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 520 }}>
                  Launch an autonomous social media agent that architects story-driven short-form
                  videos, crafts captions, and auto-schedules uploads across every platform.
                </Typography>
                <Stack direction="row" spacing={1} sx={{ mt: 3 }}>
                  <Chip color="secondary" icon={<ElectricBoltRoundedIcon />} label="Story reels" />
                  <Chip icon={<DirectionsRunRoundedIcon />} label="Agent workflow" />
                  <Chip icon={<CloudUploadRoundedIcon />} label="Auto-upload ready" />
                </Stack>
              </Box>
            </Stack>
          </CardContent>
        </Card>

        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Card>
              <CardHeader
                title="Campaign Brief"
                subheader="Feed the agent your intent. It will orchestrate a multi-platform reel drop."
              />
              <CardContent>
                <Stack spacing={2}>
                  <TextField
                    label="Topic or Offer"
                    value={formState.topic}
                    onChange={(event) =>
                      setFormState((prev) => ({ ...prev, topic: event.target.value }))
                    }
                    placeholder="e.g. 5-step Instagram growth system"
                    fullWidth
                  />
                  <TextField
                    label="Campaign Goal"
                    value={formState.campaignGoal}
                    onChange={(event) =>
                      setFormState((prev) => ({ ...prev, campaignGoal: event.target.value }))
                    }
                    placeholder="Drive webinar sign-ups, launch new product, etc."
                    fullWidth
                  />
                  <TextField
                    label="Target Audience"
                    value={formState.targetAudience}
                    onChange={(event) =>
                      setFormState((prev) => ({ ...prev, targetAudience: event.target.value }))
                    }
                    placeholder="e.g. solo founders, enterprise marketers"
                    fullWidth
                  />
                  <FormControl component="fieldset">
                    <FormLabel component="legend">Tone</FormLabel>
                    <Stack direction="row" spacing={1} flexWrap="wrap">
                      {toneOptions.map((tone) => (
                        <Chip
                          key={tone.value}
                          label={tone.label}
                          color={formState.tone === tone.value ? "primary" : "default"}
                          variant={formState.tone === tone.value ? "filled" : "outlined"}
                          onClick={() =>
                            setFormState((prev) => ({ ...prev, tone: tone.value as typeof prev.tone }))
                          }
                        />
                      ))}
                    </Stack>
                  </FormControl>
                  <TextField
                    select
                    label="Story Duration"
                    SelectProps={{ native: true }}
                    value={formState.duration}
                    onChange={(event) =>
                      setFormState((prev) => ({
                        ...prev,
                        duration: event.target.value as typeof prev.duration
                      }))
                    }
                  >
                    <option value="15">15 seconds</option>
                    <option value="30">30 seconds</option>
                    <option value="45">45 seconds</option>
                    <option value="60">60 seconds</option>
                  </TextField>
                  <FormControl component="fieldset">
                    <FormLabel component="legend">Target Platforms</FormLabel>
                    <FormGroup>
                      {platformOptions.map((option) => (
                        <FormControlLabel
                          key={option.value}
                          control={
                            <Checkbox
                              checked={formState.platforms.includes(option.value)}
                              onChange={(event) => {
                                const { checked } = event.target;
                                setFormState((prev) => ({
                                  ...prev,
                                  platforms: checked
                                    ? [...prev.platforms, option.value]
                                    : prev.platforms.filter((platform) => platform !== option.value)
                                }));
                              }}
                            />
                          }
                          label={
                            <Stack direction="row" spacing={1} alignItems="center">
                              <span>{option.label}</span>
                              <Chip
                                label={PLATFORM_CONFIGS[option.value].aspectRatio}
                                size="small"
                                variant="outlined"
                              />
                            </Stack>
                          }
                        />
                      ))}
                    </FormGroup>
                  </FormControl>
                  <TextField
                    label="Call to Action"
                    value={formState.callToAction}
                    onChange={(event) =>
                      setFormState((prev) => ({ ...prev, callToAction: event.target.value }))
                    }
                    placeholder="Optional CTA or link reference"
                    fullWidth
                  />
                  <Stack direction="row" spacing={2}>
                    <Button
                      variant="contained"
                      startIcon={isGenerating ? <CircularProgress size={20} /> : <PlayArrowRoundedIcon />}
                      onClick={handleGenerate}
                      disabled={isGenerating}
                    >
                      {isGenerating ? "Thinking..." : "Generate Agent Plan"}
                    </Button>
                    <IconButton
                      onClick={() => {
                        setFormState(defaultForm);
                        setPlan(null);
                        setPublishResults(null);
                        setAssetUrl("");
                        setErrors([]);
                      }}
                    >
                      <RefreshRoundedIcon />
                    </IconButton>
                  </Stack>
                  {errors.length > 0 && (
                    <Stack spacing={1}>
                      {errors.map((error, index) => (
                        <Alert key={index} severity="error">
                          {error}
                        </Alert>
                      ))}
                    </Stack>
                  )}
                </Stack>
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 7 }}>
            <Card>
              <CardHeader
                title="Agent Blueprint"
                subheader="Storyboard, captions, music picks, and ready-to-ship upload schedule."
                action={<Stack direction="row" spacing={1}>{platformBadges}</Stack>}
              />
              <CardContent>
                {!plan && (
                  <Box
                    sx={{
                      display: "grid",
                      placeItems: "center",
                      py: 8,
                      textAlign: "center",
                      color: "text.secondary"
                    }}
                  >
                    <Typography variant="h6" gutterBottom>
                      Generate a reel blueprint
                    </Typography>
                    <Typography variant="body2">
                      Your agent will plan scenes, hooks, captions, and cross-platform publishing.
                    </Typography>
                  </Box>
                )}

                {plan && (
                  <Stack spacing={3}>
                    <Box>
                      <Typography variant="h5" gutterBottom>
                        {plan.topic}
                      </Typography>
                      <Typography color="text.secondary">{plan.summary}</Typography>
                    </Box>
                    <Box>
                      <Typography variant="subtitle1" gutterBottom>
                        Reel Storyboard
                      </Typography>
                      <List>
                        {plan.scenes.map((scene, index) => (
                          <ListItem
                            key={scene.id}
                            sx={{
                              alignItems: "flex-start",
                              borderRadius: 2,
                              mb: 1,
                              backgroundColor: index === 0 ? "primary.50" : "background.paper",
                              border: "1px solid",
                              borderColor: "divider"
                            }}
                          >
                            <ListItemIcon sx={{ mt: 0.5 }}>
                              <CheckCircleRoundedIcon color="primary" />
                            </ListItemIcon>
                            <ListItemText
                              primary={
                                <Stack direction="row" justifyContent="space-between" spacing={2}>
                                  <Typography fontWeight={600}>{scene.title}</Typography>
                                  <Chip label={`${scene.durationSeconds}s`} size="small" />
                                </Stack>
                              }
                              secondary={
                                <Stack spacing={1} sx={{ mt: 1 }}>
                                  <Typography variant="body2">{scene.narrative}</Typography>
                                  <Typography variant="caption" color="text.secondary">
                                    Visual: {scene.visualPrompt}
                                  </Typography>
                                  <Typography variant="caption" color="text.secondary">
                                    Audio: {scene.audioIdea}
                                  </Typography>
                                  {scene.callToAction && (
                                    <Chip
                                      size="small"
                                      color="secondary"
                                      label={`CTA: ${scene.callToAction}`}
                                    />
                                  )}
                                </Stack>
                              }
                            />
                          </ListItem>
                        ))}
                      </List>
                    </Box>

                    <Divider />

                    <Box>
                      <Typography variant="subtitle1" gutterBottom>
                        Cross-Platform Rollout
                      </Typography>
                      <Stack spacing={2}>
                        {plan.schedule.map((item) => (
                          <Card variant="outlined" key={item.platform}>
                            <CardContent>
                              <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems="center">
                                <Box flex={1}>
                                  <Typography fontWeight={600}>
                                    {PLATFORM_CONFIGS[item.platform].label}
                                  </Typography>
                                  <Typography variant="body2" color="text.secondary">
                                    Publish at {format(parseISO(item.scheduledFor), "PPP p")}
                                  </Typography>
                                </Box>
                                <Stack spacing={1} sx={{ width: "100%" }}>
                                  <Tooltip title="Caption + Hashtags">
                                    <Box
                                      sx={{
                                        backgroundColor: "background.default",
                                        borderRadius: 2,
                                        p: 1.5
                                      }}
                                    >
                                      <Typography variant="body2">
                                        {plan.captions[item.platform]}
                                      </Typography>
                                      <Typography variant="caption" color="text.secondary">
                                        {plan.hashtags[item.platform].join(" ")}
                                      </Typography>
                                    </Box>
                                  </Tooltip>
                                  <Alert severity="info" icon={<CloudUploadRoundedIcon />}>
                                    {item.postingNotes}
                                  </Alert>
                                </Stack>
                              </Stack>
                            </CardContent>
                          </Card>
                        ))}
                      </Stack>
                    </Box>

                    <Divider />

                    <Box>
                      <Typography variant="subtitle1" gutterBottom>
                        Asset Production Checklist
                      </Typography>
                      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                        {plan.assetChecklist.map((item, index) => (
                          <Chip key={index} label={item} />
                        ))}
                      </Stack>
                    </Box>

                    <Box>
                      <Typography variant="subtitle1" gutterBottom>
                        Recommended Music
                      </Typography>
                      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                        {plan.recommendedMusic.map((item, index) => (
                          <Chip key={index} label={item} color="secondary" variant="outlined" />
                        ))}
                      </Stack>
                    </Box>

                    <Divider />

                    <Stack spacing={2}>
                      <TextField
                        label="Final Asset URL"
                        placeholder="https://cdn.yourstudio.com/reels/final-edit.mp4"
                        value={assetUrl}
                        onChange={(event) => setAssetUrl(event.target.value)}
                        helperText="Link to the exported vertical video file. Used for auto-scheduling uploads."
                        fullWidth
                      />

                      <Button
                        variant="contained"
                        color="secondary"
                        startIcon={
                          isPublishing ? <CircularProgress size={20} /> : <CloudUploadRoundedIcon />
                        }
                        onClick={handlePublish}
                        disabled={isPublishing}
                      >
                        {isPublishing ? "Scheduling..." : "Auto-schedule uploads"}
                      </Button>
                      {publishResults && (
                        <Stack spacing={1}>
                          {publishResults.map((result) => (
                            <Alert
                              key={result.id}
                              severity="success"
                              icon={<CheckCircleRoundedIcon />}
                              action={
                                <Button
                                  size="small"
                                  href={result.dashboardUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  View
                                </Button>
                              }
                            >
                              {PLATFORM_CONFIGS[result.platform].label}: {result.message}
                            </Alert>
                          ))}
                        </Stack>
                      )}
                    </Stack>
                  </Stack>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Stack>
    </Container>
  );
}
