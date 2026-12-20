
import React, { useState } from "react";
import { Plus, Trash2, Edit } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Quiz, Question, QuestionOption } from "@/types/course";

const questionTypes: Question["type"][] = ["multiple-choice", "true-false", "short-answer", "essay"];

interface QuizBuilderProps {
  quiz?: Quiz;
  onSave: (quiz: Quiz) => void;
  onCancel: () => void;
}

const QuizBuilder = ({ quiz, onSave, onCancel }: QuizBuilderProps) => {
  const [quizData, setQuizData] = useState<Quiz>(quiz || {
    id: `quiz-${Date.now()}`,
    title: "",
    description: "",
    questions: [],
    totalPoints: 0,
  });

  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const addQuestion = (question: Question) => {
    const updatedQuestions = editingIndex !== null 
      ? quizData.questions.map((q, index) => index === editingIndex ? question : q)
      : [...quizData.questions, question];
    
    const totalPoints = updatedQuestions.reduce((sum, q) => sum + q.points, 0);
    
    setQuizData({
      ...quizData,
      questions: updatedQuestions,
      totalPoints,
    });
    
    setCurrentQuestion(null);
    setEditingIndex(null);
  };

  const deleteQuestion = (index: number) => {
    const updatedQuestions = quizData.questions.filter((_, i) => i !== index);
    const totalPoints = updatedQuestions.reduce((sum, q) => sum + q.points, 0);
    
    setQuizData({
      ...quizData,
      questions: updatedQuestions,
      totalPoints,
    });
  };

  const editQuestion = (index: number) => {
    setCurrentQuestion(quizData.questions[index]);
    setEditingIndex(index);
  };

  return (
    <div className="space-y-4">
      <Card className="bg-slate-700 border-slate-600">
        <CardHeader>
          <CardTitle className="text-white">Questionnaire</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label className="text-slate-300">Titre du questionnaire</Label>
            <Input
              value={quizData.title}
              onChange={(e) => setQuizData({ ...quizData, title: e.target.value })}
              className="bg-slate-600 border-slate-500 text-white"
              placeholder="Ex: Quiz Chapitre 1"
            />
          </div>

          <div>
            <Label className="text-slate-300">Description</Label>
            <Textarea
              value={quizData.description}
              onChange={(e) => setQuizData({ ...quizData, description: e.target.value })}
              className="bg-slate-600 border-slate-500 text-white"
              placeholder="Description du questionnaire..."
              rows={2}
            />
          </div>

          <div>
            <Label className="text-slate-300">Durée limite (minutes)</Label>
            <Input
              type="number"
              value={quizData.timeLimit || ''}
              onChange={(e) => setQuizData({ ...quizData, timeLimit: e.target.value ? parseInt(e.target.value) : undefined })}
              className="bg-slate-600 border-slate-500 text-white"
              placeholder="Ex: 30"
            />
          </div>
        </CardContent>
      </Card>

      {/* Questions existantes */}
      {quizData.questions.length > 0 && (
        <Card className="bg-slate-700 border-slate-600">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="text-white">Questions ({quizData.questions.length})</CardTitle>
              <Badge variant="outline" className="text-slate-300 border-slate-500">
                Total: {quizData.totalPoints} points
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {quizData.questions.map((question, index) => (
              <div key={question.id} className="bg-slate-600 p-3 rounded border border-slate-500">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm text-slate-400">Q{index + 1}</span>
                      <Badge variant="secondary" className="text-xs">
                        {question.type === 'multiple-choice' ? 'QCM' : 
                         question.type === 'true-false' ? 'Vrai/Faux' :
                         question.type === 'short-answer' ? 'Réponse courte' : 'Dissertation'}
                      </Badge>
                      <span className="text-xs text-slate-400">{question.points} pts</span>
                    </div>
                    <p className="text-white text-sm">{question.question}</p>
                    {question.options && (
                      <div className="mt-2 space-y-1">
                        {question.options.map((option, optIndex) => (
                          <div key={option.id} className={`text-xs p-1 rounded ${option.isCorrect ? 'bg-green-800 text-green-200' : 'text-slate-400'}`}>
                            {String.fromCharCode(65 + optIndex)}. {option.text}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex gap-1">
                    <Button
                      onClick={() => editQuestion(index)}
                      variant="ghost"
                      size="sm"
                      className="text-slate-400 hover:text-white h-8 w-8 p-0"
                    >
                      <Edit size={12} />
                    </Button>
                    <Button
                      onClick={() => deleteQuestion(index)}
                      variant="ghost"
                      size="sm"
                      className="text-red-400 hover:text-red-300 h-8 w-8 p-0"
                    >
                      <Trash2 size={12} />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Formulaire d'ajout/édition de question */}
      <QuestionForm
        question={currentQuestion}
        onSave={addQuestion}
        onCancel={() => {
          setCurrentQuestion(null);
          setEditingIndex(null);
        }}
        isEditing={editingIndex !== null}
      />

      <div className="flex gap-3">
        <Button
          onClick={onCancel}
          variant="outline"
          className="border-slate-600 text-slate-300 hover:text-white hover:bg-slate-600"
        >
          Annuler
        </Button>
        <Button
          onClick={() => onSave(quizData)}
          disabled={!quizData.title || quizData.questions.length === 0}
          className="bg-fabrom-primary hover:bg-fabrom-primary/90"
        >
          Enregistrer le questionnaire
        </Button>
      </div>
    </div>
  );
};

interface QuestionFormProps {
  question?: Question | null;
  onSave: (question: Question) => void;
  onCancel: () => void;
  isEditing: boolean;
}

const QuestionForm = ({ question, onSave, onCancel, isEditing }: QuestionFormProps) => {
  const [questionData, setQuestionData] = useState<Question>(question || {
    id: `question-${Date.now()}`,
    type: 'multiple-choice',
    question: '',
    options: [
      { id: `option-1-${Date.now()}`, text: '', isCorrect: false },
      { id: `option-2-${Date.now()}`, text: '', isCorrect: false },
    ],
    points: 1,
  });

  const [showForm, setShowForm] = useState(isEditing);

  const updateOption = (index: number, field: 'text' | 'isCorrect', value: string | boolean) => {
    const updatedOptions = questionData.options?.map((option, i) => {
      if (i === index) {
        if (field === 'isCorrect' && value === true) {
          // Pour QCM, une seule bonne réponse
          return questionData.options?.map((opt, optIndex) => ({
            ...opt,
            isCorrect: optIndex === index
          })) || [];
        }
        return { ...option, [field]: value };
      }
      return field === 'isCorrect' && value === true ? { ...option, isCorrect: false } : option;
    });
    
    setQuestionData({ ...questionData, options: updatedOptions?.flat() });
  };

  const addOption = () => {
    const newOption: QuestionOption = {
      id: `option-${Date.now()}`,
      text: '',
      isCorrect: false,
    };
    setQuestionData({
      ...questionData,
      options: [...(questionData.options || []), newOption],
    });
  };

  const removeOption = (index: number) => {
    if (questionData.options && questionData.options.length > 2) {
      setQuestionData({
        ...questionData,
        options: questionData.options.filter((_, i) => i !== index),
      });
    }
  };

  const handleSubmit = () => {
    onSave(questionData);
    setQuestionData({
      id: `question-${Date.now()}`,
      type: 'multiple-choice',
      question: '',
      options: [
        { id: `option-1-${Date.now()}`, text: '', isCorrect: false },
        { id: `option-2-${Date.now()}`, text: '', isCorrect: false },
      ],
      points: 1,
    });
    setShowForm(false);
  };

  if (!showForm && !isEditing) {
    return (
      <Button
        onClick={() => setShowForm(true)}
        variant="outline"
        className="border-slate-600 text-slate-300 hover:text-white hover:bg-slate-700"
      >
        <Plus size={16} className="mr-2" />
        Ajouter une question
      </Button>
    );
  }

  return (
    <Card className="bg-slate-700 border-slate-600">
      <CardHeader>
        <CardTitle className="text-white">
          {isEditing ? 'Modifier la question' : 'Nouvelle question'}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label className="text-slate-300">Type de question</Label>
          <Select
            value={questionData.type}
            onValueChange={(value) => {
              const type = questionTypes.find((option) => option === value);
              if (type) setQuestionData({ ...questionData, type });
            }}
          >
            <SelectTrigger className="bg-slate-600 border-slate-500 text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-slate-700 border-slate-600">
              <SelectItem value="multiple-choice" className="text-white">QCM</SelectItem>
              <SelectItem value="true-false" className="text-white">Vrai/Faux</SelectItem>
              <SelectItem value="short-answer" className="text-white">Réponse courte</SelectItem>
              <SelectItem value="essay" className="text-white">Dissertation</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label className="text-slate-300">Question</Label>
          <Textarea
            value={questionData.question}
            onChange={(e) => setQuestionData({ ...questionData, question: e.target.value })}
            className="bg-slate-600 border-slate-500 text-white"
            placeholder="Posez votre question..."
            rows={2}
          />
        </div>

        <div>
          <Label className="text-slate-300">Points</Label>
          <Input
            type="number"
            min="1"
            value={questionData.points}
            onChange={(e) => setQuestionData({ ...questionData, points: parseInt(e.target.value) || 1 })}
            className="bg-slate-600 border-slate-500 text-white w-24"
          />
        </div>

        {(questionData.type === 'multiple-choice' || questionData.type === 'true-false') && (
          <div>
            <Label className="text-slate-300">Options de réponse</Label>
            <div className="space-y-2 mt-2">
              {questionData.options?.map((option, index) => (
                <div key={option.id} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="correct-answer"
                    checked={option.isCorrect}
                    onChange={() => updateOption(index, 'isCorrect', true)}
                    className="text-fabrom-primary"
                  />
                  <Input
                    value={option.text}
                    onChange={(e) => updateOption(index, 'text', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white flex-1"
                    placeholder={`Option ${String.fromCharCode(65 + index)}`}
                  />
                  {questionData.type === 'multiple-choice' && questionData.options && questionData.options.length > 2 && (
                    <Button
                      onClick={() => removeOption(index)}
                      variant="ghost"
                      size="sm"
                      className="text-red-400 hover:text-red-300 p-2"
                    >
                      <Trash2 size={14} />
                    </Button>
                  )}
                </div>
              ))}
              {questionData.type === 'multiple-choice' && (
                <Button
                  onClick={addOption}
                  variant="outline"
                  size="sm"
                  className="border-slate-600 text-slate-300 hover:text-white hover:bg-slate-600"
                >
                  <Plus size={14} className="mr-1" />
                  Ajouter une option
                </Button>
              )}
            </div>
          </div>
        )}

        <div className="flex gap-3 pt-4">
          <Button
            onClick={() => {
              onCancel();
              if (!isEditing) setShowForm(false);
            }}
            variant="outline"
            className="border-slate-600 text-slate-300 hover:text-white hover:bg-slate-600"
          >
            Annuler
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={!questionData.question || (questionData.options && !questionData.options.some(opt => opt.isCorrect && opt.text))}
            className="bg-fabrom-primary hover:bg-fabrom-primary/90"
          >
            {isEditing ? 'Modifier' : 'Ajouter'} la question
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default QuizBuilder;
