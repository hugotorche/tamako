import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { posts, getCommentsForPost, formatVotes } from '../../data/mockData';
import CommentItem from '../../components/CommentItem';
import { useLanguage, translateText } from '../../contexts/LanguageContext';
import { TranslationKey } from '../../i18n/translations';

const SORT_KEYS: TranslationKey[] = ['best', 'top', 'new', 'controversial'];

export default function PostDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { t, lang } = useLanguage();
  const post = posts.find((p) => p.id === id);
  const comments = getCommentsForPost(id ?? '');

  const [voted, setVoted] = useState<'up' | 'down' | null>(null);
  const [localVotes, setLocalVotes] = useState(post?.votes ?? 0);
  const [saved, setSaved] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [sortKey, setSortKey] = useState<TranslationKey>('best');
  const [translatedTitle, setTranslatedTitle] = useState<string | null>(null);
  const [translatedContent, setTranslatedContent] = useState<string | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);

  if (!post) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>{t('postNotFound')}</Text>
      </View>
    );
  }

  const voteColor = voted === 'up' ? '#FF4500' : voted === 'down' ? '#7193FF' : '#818384';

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

  return (
    <>
      <Stack.Screen options={{ title: t('postHeader'), headerBackTitle: t('back') }} />
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={styles.postHeader}>
          <TouchableOpacity
            style={styles.subredditRow}
            onPress={() => router.push(`/t/${post.subreddit}`)}
          >
            <View style={styles.subIcon}>
              <Text style={{ fontSize: 14 }}>{post.subredditIcon}</Text>
            </View>
            <Text style={styles.subredditName}>r/{post.subreddit}</Text>
            <Text style={styles.meta}>• {t('postedBy')} u/{post.author} • {post.timeAgo} {t('ago')}</Text>
          </TouchableOpacity>

          {post.awards.length > 0 && (
            <View style={styles.awardsRow}>
              {post.awards.map((award) => (
                <Text key={award.id} style={styles.award}>{award.emoji} {award.count}</Text>
              ))}
            </View>
          )}

          {post.flair && (
            <View style={[styles.flairBadge, { backgroundColor: (post.flairColor ?? '#818384') + '30' }]}>
              <Text style={[styles.flairText, { color: post.flairColor }]}>{post.flair}</Text>
            </View>
          )}

          <Text style={styles.title}>{translatedTitle ?? post.title}</Text>

          {translatedTitle && (
            <Text style={styles.translationNote}>
              {lang === 'en' ? '🇯🇵 翻訳' : '🇬🇧 Translated'}
            </Text>
          )}

          {post.isImage && post.imageUrl && (
            <Image source={{ uri: post.imageUrl }} style={styles.image} resizeMode="cover" />
          )}

          {!post.isImage && (translatedContent ?? post.content) !== '' && (
            <Text style={styles.content}>{translatedContent ?? post.content}</Text>
          )}
        </View>

        <View style={styles.actionBar}>
          <View style={styles.voteRow}>
            <TouchableOpacity onPress={() => {
              if (voted === 'up') { setVoted(null); setLocalVotes(post.votes); }
              else { setVoted('up'); setLocalVotes(post.votes + 1); }
            }}>
              <Ionicons name="arrow-up" size={20} color={voted === 'up' ? '#FF4500' : '#818384'} />
            </TouchableOpacity>
            <Text style={[styles.voteCount, { color: voteColor }]}>{formatVotes(localVotes)}</Text>
            <TouchableOpacity onPress={() => {
              if (voted === 'down') { setVoted(null); setLocalVotes(post.votes); }
              else { setVoted('down'); setLocalVotes(post.votes - 1); }
            }}>
              <Ionicons name="arrow-down" size={20} color={voted === 'down' ? '#7193FF' : '#818384'} />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.actionBtn}>
            <Ionicons name="chatbubble-outline" size={17} color="#818384" />
            <Text style={styles.actionText}>{formatVotes(post.commentCount)}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionBtn}>
            <Ionicons name="share-social-outline" size={17} color="#818384" />
            <Text style={styles.actionText}>{t('share')}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionBtn} onPress={() => setSaved(!saved)}>
            <Ionicons
              name={saved ? 'bookmark' : 'bookmark-outline'}
              size={17}
              color={saved ? '#FFB000' : '#818384'}
            />
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionBtn} onPress={handleTranslate} disabled={isTranslating}>
            {isTranslating ? (
              <ActivityIndicator size="small" color="#0079D3" />
            ) : (
              <Ionicons name="language-outline" size={17} color={translatedTitle ? '#0079D3' : '#818384'} />
            )}
            <Text style={[styles.actionText, translatedTitle && { color: '#0079D3' }]}>
              {translatedTitle ? t('showOriginal') : t('translate')}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionBtn}>
            <Ionicons name="ellipsis-horizontal" size={17} color="#818384" />
          </TouchableOpacity>
        </View>

        <View style={styles.commentSortBar}>
          <Ionicons name="chatbubble-outline" size={14} color="#818384" />
          <Text style={styles.commentCount}>{post.commentCount.toLocaleString()} {t('comments')}</Text>
          <View style={{ flex: 1 }} />
          {SORT_KEYS.map((key) => (
            <TouchableOpacity key={key} onPress={() => setSortKey(key)}>
              <Text style={[styles.sortOption, sortKey === key && styles.sortOptionActive]}>{t(key)}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.commentInput}>
          <View style={styles.commentAvatar}>
            <Text>🐉</Text>
          </View>
          <TextInput
            style={styles.commentField}
            placeholder={t('addComment')}
            placeholderTextColor="#818384"
            value={replyText}
            onChangeText={setReplyText}
            multiline
          />
          {replyText.length > 0 && (
            <TouchableOpacity style={styles.submitCommentBtn} onPress={() => setReplyText('')}>
              <Ionicons name="send" size={16} color="#FF4500" />
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.comments}>
          {comments.map((comment) => (
            <CommentItem key={comment.id} comment={comment} />
          ))}
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1A1A1B' },
  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#1A1A1B' },
  notFoundText: { color: '#818384', fontSize: 16 },
  postHeader: { padding: 14, gap: 10, borderBottomColor: '#343536', borderBottomWidth: 1 },
  subredditRow: { flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' },
  subIcon: {
    width: 24, height: 24, borderRadius: 12,
    backgroundColor: '#272729', alignItems: 'center', justifyContent: 'center',
  },
  subredditName: { color: '#D7DADC', fontSize: 13, fontWeight: '700' },
  meta: { color: '#818384', fontSize: 12 },
  awardsRow: { flexDirection: 'row', gap: 6, flexWrap: 'wrap' },
  award: {
    fontSize: 12, color: '#D7DADC', backgroundColor: '#272729',
    paddingHorizontal: 6, paddingVertical: 2, borderRadius: 10,
  },
  flairBadge: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 12 },
  flairText: { fontSize: 12, fontWeight: '600' },
  title: { color: '#D7DADC', fontSize: 18, fontWeight: '600', lineHeight: 24 },
  translationNote: { color: '#818384', fontSize: 11 },
  image: { width: '100%', height: 280, borderRadius: 10, backgroundColor: '#272729' },
  content: { color: '#D7DADC', fontSize: 14, lineHeight: 21 },
  actionBar: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: 14, paddingVertical: 10,
    borderBottomColor: '#343536', borderBottomWidth: 1, flexWrap: 'wrap',
  },
  voteRow: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: '#272729', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 6,
  },
  voteCount: { fontSize: 13, fontWeight: '700' },
  actionBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    paddingHorizontal: 10, paddingVertical: 6, borderRadius: 20, backgroundColor: '#272729',
  },
  actionText: { color: '#818384', fontSize: 13, fontWeight: '600' },
  commentSortBar: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    paddingHorizontal: 14, paddingVertical: 10,
    borderBottomColor: '#343536', borderBottomWidth: 1,
  },
  commentCount: { color: '#818384', fontSize: 13, fontWeight: '600' },
  sortOption: { color: '#818384', fontSize: 12, fontWeight: '600', paddingHorizontal: 4 },
  sortOptionActive: { color: '#FF4500' },
  commentInput: {
    flexDirection: 'row', alignItems: 'flex-start', gap: 10,
    padding: 14, borderBottomColor: '#272729', borderBottomWidth: 4,
  },
  commentAvatar: {
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: '#272729', alignItems: 'center', justifyContent: 'center',
  },
  commentField: {
    flex: 1, color: '#D7DADC', fontSize: 14, borderWidth: 1, borderColor: '#343536',
    borderRadius: 8, padding: 10, minHeight: 40, backgroundColor: '#272729',
  },
  submitCommentBtn: { padding: 8, alignSelf: 'flex-end' },
  comments: { padding: 14, gap: 4 },
});
