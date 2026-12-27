import React from 'react';
import {Composition} from 'remotion';
import {StoryEpisode} from './StoryEpisode';
export const RemotionRoot: React.FC = () => <Composition id="StoryEpisode" component={StoryEpisode} durationInFrames={18000} fps={30} width={1920} height={1080} />;
