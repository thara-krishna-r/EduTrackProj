package com.edutrack.edutrack_backend.controller;

import com.edutrack.edutrack_backend.entity.Setting;
import com.edutrack.edutrack_backend.service.SettingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/settings")
@CrossOrigin(origins = "http://localhost:5173")
public class SettingController {

    @Autowired
    private SettingService settingService;

    // Create or update a setting
    @PostMapping("/save")
    public Setting saveOrUpdateSetting(@RequestParam("userId") Long userId,
                                       @RequestParam("key") String key,
                                       @RequestParam("value") String value,
                                       @RequestParam("description") String description) {
        return settingService.saveOrUpdateSetting(userId, key, value, description);
    }

    // Get all settings
    @GetMapping("/all")
    public List<Setting> getAllSettings() {
        return settingService.getAllSettings();
    }

    // Get a setting by key
    @GetMapping("/{key}")
    public Setting getSettingByKey(@PathVariable String key) {
        return settingService.getSettingByKey(key);
    }

    // Delete a setting
    @DeleteMapping("/delete/{id}")
    public String deleteSetting(@RequestParam("userId") Long userId, @PathVariable Long id) {
        settingService.deleteSetting(userId, id);
        return "Setting deleted successfully!";
    }
}
