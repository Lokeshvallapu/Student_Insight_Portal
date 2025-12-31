from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Avg, Count

from .models import Student
from .serializers import StudentSerializer

from dotenv import load_dotenv
import os
from openai import OpenAI

load_dotenv()
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))


# fallback logic if AI quota is exhausted
def safe_generate(marks):
    m = int(marks)
    if m >= 90:
        return "Excellent"
    elif m >= 75:
        return "Good"
    elif m >= 60:
        return "Average"
    elif m >= 40:
        return "Needs Improvement"
    else:
        return "Poor"



class StudentViewSet(viewsets.ModelViewSet):
    queryset = Student.objects.all().order_by('id')
    serializer_class = StudentSerializer

    def create(self, request, *args, **kwargs):
        data = request.data.copy()
        marks = data.get("marks")

        prompt = f"Student scored {marks} marks out of 100. Provide a short performance feedback word like Excellent, Good, Average, Poor, Needs Improvement. Only return the feedback word."

        # try AI first
        try:
            ai_feedback = client.chat.completions.create(
                model="gpt-5",
                messages=[{"role": "user", "content": prompt}]
            )
            feedback = ai_feedback.choices[0].message.content.strip()
        except Exception:
            feedback = safe_generate(marks)  # fallback if quota exceeded etc.

        data["feedback"] = feedback

        serializer = self.get_serializer(data=data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)

        return Response(serializer.data, status=status.HTTP_201_CREATED)

    def update(self, request, *args, **kwargs):
        instance = self.get_object()
        data = request.data.copy()
        marks = data.get("marks", instance.marks)

        prompt = f"Student scored {marks} marks out of 100. Provide a short performance feedback word like Excellent, Good, Average, Poor, Needs Improvement. Only return the feedback word."

        # try AI first
        try:
            ai_feedback = client.chat.completions.create(
                model="gpt-5",
                messages=[{"role": "user", "content": prompt}]
            )
            feedback = ai_feedback.choices[0].message.content.strip()
        except Exception:
            feedback = safe_generate(marks)

        data["feedback"] = feedback

        serializer = self.get_serializer(instance, data=data, partial=False)
        serializer.is_valid(raise_exception=True)
        self.perform_update(serializer)

        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def stats(self, request):
        agg = Student.objects.aggregate(
            average_marks=Avg('marks'),
            total_students=Count('id')
        )
        return Response({
            "average_marks": round(agg['average_marks'] or 0, 2),
            "total_students": agg['total_students'] or 0
        })
