from django.db import models

class Event(models.Model):
    title = models.CharField("Tadbir nomi", max_length=200)
    description = models.TextField("Tadbir tavsifi")
    image = models.ImageField("Tadbir rasmi", upload_to='events/')
    location = models.CharField("Tadbir joyi", max_length=255)
    date = models.DateTimeField("Tadbir sanasi va vaqti")
    participants_count = models.PositiveIntegerField("Maksimal ishtirokchilar soni")

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title

    
    
    
class EventRegistration(models.Model):
    full_name = models.CharField("Ism-sharif", max_length=100)
    telegram_username = models.CharField(max_length=150) 
    description = models.TextField("O‘zi haqida qisqacha")
    submitted_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.full_name




class TeamMember(models.Model):
    name = models.CharField("Ism", max_length=100)
    image = models.ImageField("Rasm", upload_to='team_members/')
    profession = models.CharField("Kasbi", max_length=100)
    description = models.TextField("Tavsif")
    added_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} ({self.profession})"

