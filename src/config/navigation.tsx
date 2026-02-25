import React from 'react';
import { MediaGallery } from '../components/MediaGallery';
import { TextGallery } from '../components/TextGallery';
import { CodeGallery } from '../components/CodeGallery';
import { ContactGallery } from '../components/ContactGallery';
import { AboutGallery } from '../components/AboutGallery';
import { User } from '../types/auth';

export interface NavItem {
  id: string;
  label: string;
  iconPath: string;
  component: (props: { user: User; onClose: () => void }) => React.ReactElement;
}

export const navigationItems: NavItem[] = [
  {
    id: 'photos',
    label: 'Photos',
    iconPath: '/icons/noun-lomo.svg',
    component: ({ user, onClose }) => (
      <MediaGallery
        config={{
          title: 'Photos',
          icon: '/icons/noun-lomo.svg',
          fileType: 'image',
          acceptTypes: 'image/*',
          uploadLabel: 'Add New Photo'
        }}
        user={user}
        onClose={onClose}
      />
    )
  },
  {
    id: 'recordings',
    label: 'Audio',
    iconPath: '/icons/noun-drum-machine.svg',
    component: ({ user, onClose }) => (
      <MediaGallery
        config={{
          title: 'Audio',
          icon: '/icons/noun-drum-machine.svg',
          fileType: 'audio',
          acceptTypes: 'audio/*',
          uploadLabel: 'Add New Recording'
        }}
        user={user}
        onClose={onClose}
      />
    )
  },
  {
    id: 'videos',
    label: 'Videos',
    iconPath: '/icons/noun-lomokino.svg',
    component: ({ user, onClose }) => (
      <MediaGallery
        config={{
          title: 'Videos',
          icon: '/icons/noun-lomokino.svg',
          fileType: 'video',
          acceptTypes: 'video/*',
          uploadLabel: 'Add New Video'
        }}
        user={user}
        onClose={onClose}
      />
    )
  },
  {
    id: 'texts',
    label: 'Texts',
    iconPath: '/icons/noun-typewriter.svg',
    component: ({ user, onClose }) => <TextGallery user={user} onClose={onClose} />
  },
  {
    id: 'code',
    label: 'Code',
    iconPath: '/icons/noun-computer.svg',
    component: ({ onClose }) => <CodeGallery onClose={onClose} />
  },
  {
    id: 'contact',
    label: 'Contact',
    iconPath: '/icons/noun-walkie-talkie.svg',
    component: ({ onClose }) => <ContactGallery onClose={onClose} />
  },
  {
    id: 'about',
    label: 'About/Credits',
    iconPath: '/icons/noun-magnifying-glass.svg',
    component: ({ onClose }) => <AboutGallery onClose={onClose} />
  }
];
