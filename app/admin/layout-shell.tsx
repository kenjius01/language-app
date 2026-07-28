'use client';

import ArrowBackRounded from '@mui/icons-material/ArrowBackRounded';
import AutoStoriesRounded from '@mui/icons-material/AutoStoriesRounded';
import { Box, IconButton, Tooltip, Typography } from '@mui/material';
import {
  AppBar,
  type AppBarProps,
  Layout,
  type LayoutProps,
  Menu,
  TitlePortal,
  ToggleThemeButton,
} from 'react-admin';

const AdminAppBar = (props: AppBarProps) => (
  <AppBar
    {...props}
    color="inherit"
    elevation={0}
    toolbar={
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
        <Tooltip title="Back to learning">
          <IconButton component="a" href="/learn" aria-label="Back to learning" color="inherit">
            <ArrowBackRounded />
          </IconButton>
        </Tooltip>
        <ToggleThemeButton />
      </Box>
    }
    sx={{ borderBottom: '1px solid var(--admin-border)', backdropFilter: 'blur(18px)' }}
  >
    <Box sx={{ display: 'flex', minWidth: 0, flex: 1, alignItems: 'center', gap: 1.25 }}>
      <Box
        sx={{
          display: { xs: 'none', sm: 'grid' },
          width: 36,
          height: 36,
          placeItems: 'center',
          borderRadius: 2.5,
          color: 'primary.contrastText',
          background: 'linear-gradient(145deg, #38bdf8, #0284c7)',
        }}
      >
        <AutoStoriesRounded fontSize="small" />
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography variant="subtitle1" fontWeight={900} lineHeight={1.15}>
          Lingo Studio
        </Typography>
        <TitlePortal
          variant="caption"
          sx={{ display: { xs: 'none', sm: 'block' }, color: 'text.secondary' }}
        />
      </Box>
    </Box>
  </AppBar>
);

const AdminMenu = () => (
  <Menu sx={{ pt: 1.5 }}>
    <Menu.DashboardItem primaryText="Overview" />
    <Menu.ResourceItems />
  </Menu>
);

export const AdminLayout = (props: LayoutProps) => (
  <Layout {...props} appBar={AdminAppBar} menu={AdminMenu} appBarAlwaysOn />
);
