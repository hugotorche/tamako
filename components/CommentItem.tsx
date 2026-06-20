import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Comment, formatVotes } from '../data/mockData';

type Props = {
  comment: Comment;
};

const INDENT_COLORS = ['#FF4500', '#7193FF', '#46D160', '#FFB000', '#FF585B'];

export default function CommentItem({ comment }: Props) {
  const [collapsed, setCollapsed] = useState(false);
  const [voted, setVoted] = useState<'up' | 'down' | null>(null);
  const [localVotes, setLocalVotes] = useState(comment.votes);

  const indentColor = INDENT_COLORS[comment.depth % INDENT_COLORS.length];
  const indentWidth = comment.depth * 12;

  return (
    <View style={{ marginLeft: indentWidth }}>
      {comment.depth > 0 && (
        <View style={[styles.indentLine, { backgroundColor: indentColor }]} />
      )}
      <View style={styles.commentBody}>
        {/* Author row */}
        <TouchableOpacity
          style={styles.authorRow}
          onPress={() => setCollapsed(!collapsed)}
        >
          <Text style={styles.author}>u/{comment.author}</Text>
          <Text style={styles.dot}>•</Text>
          <Text style={styles.time}>{comment.timeAgo} ago</Text>
          <Ionicons
            name={collapsed ? 'chevron-down' : 'chevron-up'}
            size={12}
            color="#818384"
            style={{ marginLeft: 4 }}
          />
        </TouchableOpacity>

        {!collapsed && (
          <>
            <Text style={styles.content}>{comment.content}</Text>

            <View style={styles.actions}>
              <TouchableOpacity
                style={styles.voteBtn}
                onPress={() => {
                  if (voted === 'up') { setVoted(null); setLocalVotes(comment.votes); }
                  else { setVoted('up'); setLocalVotes(comment.votes + 1); }
                }}
              >
                <Ionicons
                  name="arrow-up"
                  size={14}
                  color={voted === 'up' ? '#FF4500' : '#818384'}
                />
                <Text style={[styles.votes, voted === 'up' && { color: '#FF4500' }]}>
                  {formatVotes(localVotes)}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  if (voted === 'down') { setVoted(null); setLocalVotes(comment.votes); }
                  else { setVoted('down'); setLocalVotes(comment.votes - 1); }
                }}
              >
                <Ionicons
                  name="arrow-down"
                  size={14}
                  color={voted === 'down' ? '#7193FF' : '#818384'}
                />
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionBtn}>
                <Text style={styles.actionText}>Reply</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionBtn}>
                <Ionicons name="share-social-outline" size={13} color="#818384" />
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionBtn}>
                <Ionicons name="ellipsis-horizontal" size={13} color="#818384" />
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>

      {!collapsed && comment.replies.map((reply) => (
        <CommentItem key={reply.id} comment={reply} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  indentLine: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 2,
    borderRadius: 1,
  },
  commentBody: {
    paddingLeft: 10,
    paddingVertical: 8,
    gap: 6,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  author: {
    color: '#D7DADC',
    fontSize: 12,
    fontWeight: '700',
  },
  dot: {
    color: '#818384',
    fontSize: 10,
  },
  time: {
    color: '#818384',
    fontSize: 11,
  },
  content: {
    color: '#D7DADC',
    fontSize: 14,
    lineHeight: 20,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  voteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  votes: {
    color: '#818384',
    fontSize: 12,
    fontWeight: '700',
  },
  actionBtn: {
    padding: 2,
  },
  actionText: {
    color: '#818384',
    fontSize: 12,
    fontWeight: '600',
  },
});
