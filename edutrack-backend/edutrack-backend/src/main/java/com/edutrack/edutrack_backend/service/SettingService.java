package com.edutrack.edutrack_backend.service;

import com.edutrack.edutrack_backend.entity.AuditLog;
import com.edutrack.edutrack_backend.entity.Setting;
import com.edutrack.edutrack_backend.entity.User;
import com.edutrack.edutrack_backend.repository.AuditLogRepository;
import com.edutrack.edutrack_backend.repository.SettingRepository;
import com.edutrack.edutrack_backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class SettingService {

    @Autowired
    private SettingRepository settingRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private AuditLogRepository auditLogRepository;

    // Create or update a setting
    public Setting saveOrUpdateSetting(Long userId, String key, String value, String description) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Setting setting = settingRepository.findBySettingKey(key).orElse(new Setting());
        String oldValue = setting.getSettingValue();

        setting.setSettingKey(key);
        setting.setSettingValue(value);
        setting.setSettingDescription(description);
        if (setting.getCreatedAt() == null) setting.setCreatedAt(LocalDateTime.now());
        setting.setUpdatedAt(LocalDateTime.now());

        Setting savedSetting = settingRepository.save(setting);

        // Audit log
        auditLogRepository.save(new AuditLog(user,
                oldValue == null ? "CREATE" : "UPDATE",
                "settings",
                savedSetting.getSettingId(),
                oldValue,
                value,
                LocalDateTime.now()));

        return savedSetting;
    }

    // Get all settings
    public List<Setting> getAllSettings() {
        return settingRepository.findAll();
    }

    // Get setting by key
    public Setting getSettingByKey(String key) {
        return settingRepository.findBySettingKey(key)
                .orElseThrow(() -> new RuntimeException("Setting not found with key: " + key));
    }

    // Delete a setting
    public void deleteSetting(Long userId, Long id) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Setting setting = settingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Setting not found"));

        String oldValue = setting.getSettingValue();
        settingRepository.delete(setting);

        // Audit log
        auditLogRepository.save(new AuditLog(user,
                "DELETE",
                "settings",
                id,
                oldValue,
                null,
                LocalDateTime.now()));
    }
}
