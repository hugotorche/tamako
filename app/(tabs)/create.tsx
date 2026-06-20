import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const POST_TYPES = [
  { id: 'text', label: 'Text', icon: 'document-text-outline' },
  { id: 'image', label: 'Image', icon: 'image-outline' },
  { id: 'link', label: 'Link', icon: 'link-outline' },
  { id: 'poll', label: 'Poll', icon: 'bar-chart-outline' },
] as const;

export default function CreateScreen() {
  const [postType, setPostType] = useState<'text' | 'image' | 'link' | 'poll'>('text');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [community, setCommunity] = useState('');

  const handleSubmit = () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Please add a title.');
      return;
    }
    Alert.alert('Posted!', 'Your post has been submitted to r/' + (community || 'all'), [
      { text: 'OK', onPress: () => { setTitle(''); setBody(''); setCommunity(''); } },
    ]);
  };

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
      {/* Community selector */}
      <TouchableOpacity style={styles.communityBtn}>
        <Ionicons name="people-outline" size={18} color="#818384" />
        <Text style={[styles.communityText, community && { color: '#D7DADC' }]}>
          {community ? `r/${community}` : 'Choose a community'}
        </Text>
        <Ionicons name="chevron-down" size={16} color="#818384" />
      </TouchableOpacity>

      {/* Post type tabs */}
      <View style={styles.typeRow}>
        {POST_TYPES.map((type) => (
          <TouchableOpacity
            key={type.id}
            style={[styles.typeBtn, postType === type.id && styles.typeBtnActive]}
            onPress={() => setPostType(type.id as typeof postType)}
          >
            <Ionicons
              name={type.icon as any}
              size={16}
              color={postType === type.id ? '#FF4500' : '#818384'}
            />
            <Text style={[styles.typeLabel, postType === type.id && { color: '#FF4500' }]}>
              {type.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Title input */}
      <View style={styles.inputCard}>
        <TextInput
          style={styles.titleInput}
          placeholder="Title"
          placeholderTextColor="#818384"
          value={title}
          onChangeText={setTitle}
          multiline
          maxLength={300}
        />
        <Text style={styles.charCount}>{title.length}/300</Text>
      </View>

      {/* Body input */}
      {postType === 'text' && (
        <View style={styles.inputCard}>
          <TextInput
            style={styles.bodyInput}
            placeholder="Text (optional)"
            placeholderTextColor="#818384"
            value={body}
            onChangeText={setBody}
            multiline
          />
        </View>
      )}

      {postType === 'image' && (
        <TouchableOpacity style={styles.uploadArea}>
          <Ionicons name="cloud-upload-outline" size={32} color="#818384" />
          <Text style={styles.uploadText}>Tap to upload an image or video</Text>
        </TouchableOpacity>
      )}

      {postType === 'link' && (
        <View style={styles.inputCard}>
          <TextInput
            style={styles.titleInput}
            placeholder="URL"
            placeholderTextColor="#818384"
            keyboardType="url"
            autoCapitalize="none"
          />
        </View>
      )}

      {postType === 'poll' && (
        <View style={styles.inputCard}>
          {['Option 1', 'Option 2'].map((placeholder, i) => (
            <TextInput
              key={i}
              style={[styles.titleInput, i > 0 && { borderTopColor: '#343536', borderTopWidth: 1 }]}
              placeholder={placeholder}
              placeholderTextColor="#818384"
            />
          ))}
          <TouchableOpacity style={styles.addOptionBtn}>
            <Ionicons name="add" size={16} color="#0079D3" />
            <Text style={styles.addOptionText}>Add option</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Tags / Flair */}
      <View style={styles.optionsRow}>
        <TouchableOpacity style={styles.optionChip}>
          <Ionicons name="pricetag-outline" size={15} color="#818384" />
          <Text style={styles.optionText}>Flair</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.optionChip}>
          <Ionicons name="eye-off-outline" size={15} color="#818384" />
          <Text style={styles.optionText}>Spoiler</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.optionChip}>
          <Ionicons name="warning-outline" size={15} color="#818384" />
          <Text style={styles.optionText}>NSFW</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.optionChip}>
          <Ionicons name="location-outline" size={15} color="#818384" />
          <Text style={styles.optionText}>OC</Text>
        </TouchableOpacity>
      </View>

      {/* Submit */}
      <TouchableOpacity
        style={[styles.submitBtn, !title.trim() && styles.submitBtnDisabled]}
        onPress={handleSubmit}
      >
        <Text style={styles.submitText}>Post</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A1B',
  },
  communityBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    margin: 12,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#272729',
    borderWidth: 1,
    borderColor: '#343536',
  },
  communityText: {
    flex: 1,
    color: '#818384',
    fontSize: 14,
    fontWeight: '600',
  },
  typeRow: {
    flexDirection: 'row',
    borderTopColor: '#343536',
    borderTopWidth: 1,
    borderBottomColor: '#343536',
    borderBottomWidth: 1,
  },
  typeBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingVertical: 12,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  typeBtnActive: {
    borderBottomColor: '#FF4500',
  },
  typeLabel: {
    color: '#818384',
    fontSize: 13,
    fontWeight: '600',
  },
  inputCard: {
    margin: 12,
    borderRadius: 8,
    backgroundColor: '#272729',
    borderWidth: 1,
    borderColor: '#343536',
    overflow: 'hidden',
  },
  titleInput: {
    color: '#D7DADC',
    fontSize: 16,
    padding: 14,
    minHeight: 50,
  },
  charCount: {
    color: '#818384',
    fontSize: 12,
    textAlign: 'right',
    padding: 8,
  },
  bodyInput: {
    color: '#D7DADC',
    fontSize: 14,
    padding: 14,
    minHeight: 120,
    textAlignVertical: 'top',
  },
  uploadArea: {
    margin: 12,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#343536',
    borderStyle: 'dashed',
    padding: 40,
    alignItems: 'center',
    gap: 10,
  },
  uploadText: {
    color: '#818384',
    fontSize: 14,
    textAlign: 'center',
  },
  addOptionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    padding: 12,
    borderTopColor: '#343536',
    borderTopWidth: 1,
  },
  addOptionText: {
    color: '#0079D3',
    fontSize: 14,
    fontWeight: '600',
  },
  optionsRow: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    gap: 8,
    flexWrap: 'wrap',
  },
  optionChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#343536',
  },
  optionText: {
    color: '#818384',
    fontSize: 13,
    fontWeight: '600',
  },
  submitBtn: {
    margin: 16,
    backgroundColor: '#FF4500',
    borderRadius: 24,
    paddingVertical: 14,
    alignItems: 'center',
  },
  submitBtnDisabled: {
    opacity: 0.5,
  },
  submitText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
