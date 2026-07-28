'use client';

import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded';
import AutoAwesomeRounded from '@mui/icons-material/AutoAwesomeRounded';
import BookRounded from '@mui/icons-material/BookRounded';
import LayersRounded from '@mui/icons-material/LayersRounded';
import QuizRounded from '@mui/icons-material/QuizRounded';
import SchoolRounded from '@mui/icons-material/SchoolRounded';
import SegmentRounded from '@mui/icons-material/SegmentRounded';
import {
  Box,
  Card,
  CardActionArea,
  Chip,
  LinearProgress,
  Paper,
  Skeleton,
  Stack,
  Typography,
} from '@mui/material';
import type { ElementType } from 'react';
import { useGetList } from 'react-admin';

const resources = [
  {
    name: 'courses',
    label: 'Courses',
    eyebrow: 'Learning languages',
    icon: BookRounded,
    color: '#0ea5e9',
  },
  {
    name: 'units',
    label: 'Units',
    eyebrow: 'Course chapters',
    icon: LayersRounded,
    color: '#8b5cf6',
  },
  {
    name: 'lessons',
    label: 'Lessons',
    eyebrow: 'Learning sessions',
    icon: SchoolRounded,
    color: '#22c55e',
  },
  {
    name: 'challenges',
    label: 'Exercises',
    eyebrow: 'Interactive practice',
    icon: QuizRounded,
    color: '#f59e0b',
  },
  {
    name: 'challengeOptions',
    label: 'Answer options',
    eyebrow: 'Exercise choices',
    icon: SegmentRounded,
    color: '#f43f5e',
  },
] as const;

export function AdminDashboard() {
  return (
    <Box sx={{ p: { xs: 2, sm: 3, lg: 4 }, maxWidth: 1440, mx: 'auto' }}>
      <Paper
        sx={{
          position: 'relative',
          overflow: 'hidden',
          p: { xs: 3, sm: 4.5 },
          borderRadius: 4,
          color: '#fff',
          background: 'linear-gradient(125deg, #075985 0%, #0284c7 48%, #22c55e 135%)',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            width: 280,
            height: 280,
            right: -70,
            top: -140,
            borderRadius: '50%',
            bgcolor: 'rgba(255,255,255,.12)',
          }}
        />
        <Stack direction="row" alignItems="center" spacing={1} mb={2}>
          <AutoAwesomeRounded fontSize="small" />
          <Typography variant="overline" fontWeight={800} letterSpacing=".12em">
            Content workspace
          </Typography>
        </Stack>
        <Typography variant="h3" sx={{ maxWidth: 700, fontSize: { xs: 32, sm: 44 } }}>
          Build learning experiences that feel alive.
        </Typography>
        <Typography sx={{ mt: 1.5, maxWidth: 650, color: 'rgba(255,255,255,.78)' }}>
          Organize courses, lessons and exercises from one focused workspace. Start at the top of
          the learning hierarchy and work your way down.
        </Typography>
      </Paper>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', xl: 'repeat(5, 1fr)' },
          gap: 2,
          mt: 3,
        }}
      >
        {resources.map((resource) => (
          <ResourceCard key={resource.name} {...resource} />
        ))}
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', lg: '1.35fr .65fr' },
          gap: 2,
          mt: 3,
        }}
      >
        <Paper variant="outlined" sx={{ p: { xs: 2.5, sm: 3.5 }, borderRadius: 4 }}>
          <Typography variant="h6">Publishing workflow</Typography>
          <Typography variant="body2" color="text.secondary" mt={0.5}>
            Follow the content hierarchy to keep every learning path connected.
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(5, 1fr)' },
              gap: 1.5,
              mt: 3,
            }}
          >
            {resources.map(({ name, label, icon: Icon }, index) => (
              <Card key={name} variant="outlined" sx={{ boxShadow: 'none', borderRadius: 3 }}>
                <CardActionArea href={`#/${name}`} sx={{ height: '100%', p: 2 }}>
                  <Stack direction="row" alignItems="center" justifyContent="space-between">
                    <Typography variant="caption" color="text.secondary" fontWeight={800}>
                      0{index + 1}
                    </Typography>
                    <Icon color="primary" fontSize="small" />
                  </Stack>
                  <Typography variant="body2" fontWeight={800} mt={2}>
                    {label}
                  </Typography>
                </CardActionArea>
              </Card>
            ))}
          </Box>
        </Paper>

        <Paper variant="outlined" sx={{ p: { xs: 2.5, sm: 3.5 }, borderRadius: 4 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Box>
              <Typography variant="h6">Content health</Typography>
              <Typography variant="body2" color="text.secondary">
                Structure readiness
              </Typography>
            </Box>
            <Chip label="Live" color="success" size="small" />
          </Stack>
          <Typography variant="h3" mt={3}>
            5/5
          </Typography>
          <LinearProgress
            variant="determinate"
            value={100}
            color="secondary"
            sx={{ mt: 1.5, height: 8, borderRadius: 99 }}
          />
          <Typography variant="body2" color="text.secondary" mt={2}>
            All core content collections are connected and ready to manage.
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
}

function ResourceCard({
  name,
  label,
  eyebrow,
  icon: Icon,
  color,
}: {
  name: string;
  label: string;
  eyebrow: string;
  icon: ElementType;
  color: string;
}) {
  const { data, total, isPending } = useGetList(name, {
    pagination: { page: 1, perPage: 1 },
  });
  const resolvedTotal =
    typeof total === 'number' && Number.isFinite(total)
      ? total
      : Array.isArray(data)
        ? data.length
        : null;
  const displayTotal = resolvedTotal === null ? '—' : String(resolvedTotal);

  return (
    <Card sx={{ minWidth: 0 }}>
      <CardActionArea href={`#/${name}`} sx={{ height: '100%', p: 2.5 }}>
        <Stack direction="row" alignItems="flex-start" justifyContent="space-between" spacing={1}>
          <Box
            sx={{
              width: 44,
              height: 44,
              display: 'grid',
              placeItems: 'center',
              borderRadius: 3,
              color,
              bgcolor: `${color}18`,
            }}
          >
            <Icon />
          </Box>
          <ArrowForwardRounded fontSize="small" sx={{ color: 'text.disabled' }} />
        </Stack>
        <Typography variant="h4" mt={2.5}>
          {isPending ? <Skeleton width={46} /> : displayTotal}
        </Typography>
        <Typography fontWeight={800} mt={0.5}>
          {label}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {eyebrow}
        </Typography>
      </CardActionArea>
    </Card>
  );
}
