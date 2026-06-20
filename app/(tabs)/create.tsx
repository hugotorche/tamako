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
import { useLanguage } from '../../contexts/LanguageContext';

const POST_TYPE_KEYS = ['text', 'image', 'link', 'poll'] as const;
const POST_TYPE_ICONS: Record<string, string> = {
  text: 'document-text-outline',
  image: 'image-outline',
  link: 'link-outline',
  poll: 'bar-chart-outline',
};

export default function CreateScreen() {
  const { t } = useLanguage();
  const [postType, setPostType] = useState<'text' | 'image' | 'link' | 'poll'>('text');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [community, setCommunity] = useState('');

  const handleSubmit = () => {
    if (!title.trim()) {
      Alert.alert(t('errorTitle'), t('errorBody'));
      return;
    }
    Alert.alert(t('postedTitle'), `${t('postedTo')} r/${community || 'all'}`, [
      { text: t('ok'), onPress: () => { setTitle(''); setBody(''); setCommunity(''); } },
    ]);
  };

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
      <TouchableOpacity style={styles.communityBtn}>
        <Ionicons name="people-outline" size={18} color="#818384" />
        <Text style={[styles.communityText, community && { color: '#D7DADC' }]}>
          {community ? `r/${community}` : t('chooseACommunity')}
        </Text>
        <Ionicons name="chevron-down" size={16} color="#818384" />
      </TouchableOpacity>

      <View style={styles.typeRow}>
        {POST_TYPE_KEYS.map((type) => (
          <TouchableOpacity
            key={type}
            style={[styles.typeBtn, postType === type && styles.typeBtnActive]}
            onPress={() => setPostType(type)}
          >
            <Ionicons
              name={POST_TYPE_ICONS[type] as any}
              size={16}
              color={postType === type ? '#FF4500' : '#818384'}
            />
            <Text style={[styles.typeLabel, postType === type && { color: '#FF4500' }]}>
              {t(type as any)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.inputCard}>
        <TextInput
          style={styles.titleInput}
          placeholder={t('titlePlaceholder')}
          placeholderTextColor="#818384"
          value={title}
          onChangeText={setTitle}
          multiline
          maxLength={300}
        />
        <Text style={styles.charCount}>{title.length}/300</Text>
      </View>

      {postType === 'text' && (
        <View style={styles.inputCard}>
          <TextInput
            style={styles.bodyInput}
            placeholder={t('textOptional')}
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
          <Text style={styles.uploadText}>{t('uploadImage')}</Text>
        </TouchableOpacity>
      )}

      {postType === 'link' && (
        <View style={styles.inputCard}>
          <TextInput
            style={styles.titleInput}
            placeholder={t('url')}
            placeholderTextColor="#818384"
            keyboardType="url"
            autoCapitalize="none"
          />
        </View>
      )}

      {postType === 'poll' && (
        <View style={styles.inputCard}>
          {([t('option1'), t('option2')] as string[]).map((placeholder, i) => (
            <TextInput
              key={i}
              style={[styles.titleInput, i > 0 && { borderTopColor: '#343536', borderTopWidth: 1 }]}
              placeholder={placeholder}
              placeholderTextColor="#818384"
            />
          ))}
          <TouchableOpacity style={styles.addOptionBtn}>
            <Ionicons name="add" size={16} color="#0079D3" />
            <Text style={styles.addOptionText}>{t('addOption')}</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.optionsRow}>
        {(['flair', 'spoiler', 'nsfw', 'oc'] as const).map((key) => (
          <TouchableOpacity key={key} style={styles.optionChip}>
            <Ionicons
              name={key === 'flair' ? 'pricetag-outline' : key === 'spoiler' ? 'eye-off-outline' : key === 'nsfw' ? 'warning-outline' : 'location-outline'}
              size={15}
              color="#818384"
            />
            <Text style={styles.optionText}>{t(key)}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={[styles.submitBtn, !title.trim() && styles.submitBtnDisabled]}
        onPress={handleSubmit}
      >
        <Text style={styles.submitText}>{t('post')}</Text>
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
