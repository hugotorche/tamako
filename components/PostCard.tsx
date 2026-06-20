import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Post, formatVotes } from '../data/mockData';
import { useLanguage, translateText } from '../contexts/LanguageContext';

type Props = {
  post: Post;
  compact?: boolean;
};

export default function PostCard({ post, compact = false }: Props) {
  const { t, lang } = useLanguage();
  const [voted, setVoted] = useState<'up' | 'down' | null>(null);
  const [localVotes, setLocalVotes] = useState(post.votes);
  const [saved, setSaved] = useState(false);
  const [translatedTitle, setTranslatedTitle] = useState<string | null>(null);
  const [translatedContent, setTranslatedContent] = useState<string | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);
  const router = useRouter();

  const handleUpvote = () => {
    if (voted === 'up') { setVoted(null); setLocalVotes(post.votes); }
    else { setVoted('up'); setLocalVotes(post.votes + 1); }
  };

  const handleDownvote = () => {
    if (voted === 'down') { setVoted(null); setLocalVotes(post.votes); }
    else { setVoted('down'); setLocalVotes(post.votes - 1); }
  };

  const handleTranslate = async () => {
    if (translatedTitle) {
      setTranslatedTitle(null);
      setTranslatedContent(null);
      return;
    }
    setIsTranslating(true);
    try {
      const targetLang = lang === 'en' ? 'ja' : 'en';
      const [title, content] = await Promise.all([
        translateText(post.title, targetLang),
        post.content ? translateText(post.content, targetLang) : Promise.resolve(''),
      ]);
      setTranslatedTitle(title);
      setTranslatedContent(content || null);
    } finally {
      setIsTranslating(false);
    }
  };

  const voteColor = voted === 'up' ? '#FF4500' : voted === 'down' ? '#7193FF' : '#818384';

  return (
    <Pressable
      style={styles.card}
      onPress={() => router.push(`/post/${post.id}`)}
    >
      <View style={styles.voteCol}>
        <TouchableOpacity onPress={handleUpvote}>
          <Ionicons name="arrow-up" size={20} color={voted === 'up' ? '#FF4500' : '#818384'} />
        </TouchableOpacity>
        <Text style={[styles.voteCount, { color: voteColor }]}>{formatVotes(localVotes)}</Text>
        <TouchableOpacity onPress={handleDownvote}>
          <Ionicons name="arrow-down" size={20} color={voted === 'down' ? '#7193FF' : '#818384'} />
        </TouchableOpacity>
      </View>

      <View style={styles.contentCol}>
        <View style={styles.metaRow}>
          <Text style={styles.subredditIcon}>{post.subredditIcon}</Text>
          <TouchableOpacity onPress={() => router.push(`/t/${post.subreddit}`)}>
            <Text style={styles.subredditName}>r/{post.subreddit}</Text>
          </TouchableOpacity>
          <Text style={styles.dot}>•</Text>
          <Text style={styles.timeAgo}>{t('postedBy')} u/{post.author} {post.timeAgo} {t('ago')}</Text>
        </View>

        {post.awards.length > 0 && (
          <View style={styles.awardsRow}>
            {post.awards.map((award) => (
              <Text key={award.id} style={styles.award}>{award.emoji} {award.count}</Text>
            ))}
          </View>
        )}

        <View style={styles.titleRow}>
          {post.flair && (
            <View style={[styles.flairBadge, { backgroundColor: post.flairColor + '30' }]}>
              <Text style={[styles.flairText, { color: post.flairColor }]}>{post.flair}</Text>
            </View>
          )}
          <Text style={styles.title} numberOfLines={compact ? 3 : undefined}>
            {translatedTitle ?? post.title}
          </Text>
        </View>

        {translatedTitle && (
          <Text style={styles.translationNote}>
            {lang === 'en' ? '🇯🇵 翻訳' : '🇬🇧 Translated'}
          </Text>
        )}

        {post.isImage && post.imageUrl && (
          <Image source={{ uri: post.imageUrl }} style={styles.image} resizeMode="cover" />
        )}

        {!post.isImage && (translatedContent ?? post.content) !== '' && (
          <Text style={styles.content} numberOfLines={2}>
            {translatedContent ?? post.content}
          </Text>
        )}

        <View style={styles.actionBar}>
          <TouchableOpacity style={styles.action} onPress={() => router.push(`/post/${post.id}`)}>
            <Ionicons name="chatbubble-outline" size={15} color="#818384" />
            <Text style={styles.actionText}>{formatVotes(post.commentCount)}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.action}>
            <Ionicons name="share-social-outline" size={15} color="#818384" />
            <Text style={styles.actionText}>{t('share')}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.action} onPress={() => setSaved(!saved)}>
            <Ionicons
              name={saved ? 'bookmark' : 'bookmark-outline'}
              size={15}
              color={saved ? '#FFB000' : '#818384'}
            />
            <Text style={[styles.actionText, saved && { color: '#FFB000' }]}>
              {saved ? t('saved') : t('save')}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.action, styles.translateBtn]} onPress={handleTranslate} disabled={isTranslating}>
            {isTranslating ? (
              <ActivityIndicator size="small" color="#0079D3" />
            ) : (
              <>
                <Ionicons name="language-outline" size={15} color={translatedTitle ? '#0079D3' : '#818384'} />
                <Text style={[styles.actionText, translatedTitle && { color: '#0079D3' }]}>
                  {isTranslating ? t('translating') : translatedTitle ? t('showOriginal') : t('translate')}
                </Text>
              </>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1A1A1B',
    borderColor: '#343536',
    borderTopWidth: 1,
    flexDirection: 'row',
    paddingVertical: 10,
    paddingHorizontal: 8,
    gap: 8,
  },
  voteCol: {
    alignItems: 'center',
    gap: 2,
    minWidth: 32,
    paddingTop: 2,
  },
  voteCount: {
    fontSize: 12,
    fontWeight: '700',
  },
  contentCol: {
    flex: 1,
    gap: 6,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 4,
  },
  subredditIcon: { fontSize: 13 },
  subredditName: { color: '#D7DADC', fontSize: 12, fontWeight: '700' },
  dot: { color: '#818384', fontSize: 10 },
  timeAgo: { color: '#818384', fontSize: 11, flex: 1 },
  awardsRow: { flexDirection: 'row', gap: 6, flexWrap: 'wrap' },
  award: {
    fontSize: 12,
    color: '#D7DADC',
    backgroundColor: '#272729',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
  },
  titleRow: { gap: 4 },
  flairBadge: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 12 },
  flairText: { fontSize: 11, fontWeight: '600' },
  title: { color: '#D7DADC', fontSize: 15, fontWeight: '500', lineHeight: 20 },
  translationNote: { color: '#818384', fontSize: 11 },
  image: { width: '100%', height: 220, borderRadius: 8, backgroundColor: '#272729' },
  content: { color: '#818384', fontSize: 13, lineHeight: 18 },
  actionBar: { flexDirection: 'row', gap: 4, marginTop: 4, flexWrap: 'wrap' },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 20,
    backgroundColor: '#272729',
  },
  translateBtn: {
    minWidth: 80,
    justifyContent: 'center',
  },
  actionText: { color: '#818384', fontSize: 12, fontWeight: '600' },
});
