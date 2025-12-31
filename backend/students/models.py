from django.db import models

# Create your models here.

class Student(models.Model):
    name = models.CharField(max_length=120)
    email = models.EmailField(unique=True)
    marks = models.PositiveIntegerField()
    course = models.CharField(max_length=120)
    feedback = models.CharField(max_length=255, blank=True)   

    def __str__(self):
        return self.name
